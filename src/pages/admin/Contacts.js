import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../../utils/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Contacts = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, unread, read, replied
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', error: false });
  const [replyText, setReplyText] = useState('');
  const [sendingReply, setSendingReply] = useState(false);
  const [showReplyForm, setShowReplyForm] = useState(false);

  // Toast notification
  const showToast = (message, isError = false) => {
    setToast({ show: true, message, error: isError });
    setTimeout(() => setToast({ show: false, message: '', error: false }), 3000);
  };

  // Load contact messages - wrapped in useCallback ✅ FIXED
  const loadMessages = useCallback(async () => {
    try {
      setLoading(true);
      
      let query = supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });

      // Apply filter
      if (filter === 'unread') {
        query = query.eq('status', 'unread');
      } else if (filter === 'read') {
        query = query.eq('status', 'read');
      } else if (filter === 'replied') {
        query = query.eq('status', 'replied');
      }

      const { data, error } = await query;

      if (error) throw error;
      
      setMessages(data || []);
      
    } catch (error) {
      console.error('Error loading messages:', error);
      showToast('Failed to load messages', true);
    } finally {
      setLoading(false);
    }
  }, [filter]); // ✅ Added filter as dependency

  // Check if user is admin
  useEffect(() => {
    const checkAdmin = async () => {
      if (!user) {
        navigate('/login');
        return;
      }

      // Check if user has admin role in profiles table
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

      if (!profile || profile.role !== 'admin') {
        showToast('Access denied. Admin privileges required.', true);
        navigate('/');
        return;
      }

      // Load messages if admin
      await loadMessages();
    };

    checkAdmin();
  }, [user, navigate, loadMessages]); // ✅ Added loadMessages to dependencies

  // Mark message as read
  const markAsRead = async (messageId) => {
    try {
      const { error } = await supabase
        .from('contact_messages')
        .update({ status: 'read' })
        .eq('id', messageId);

      if (error) throw error;

      // Update local state
      setMessages(prev => prev.map(msg => 
        msg.id === messageId ? { ...msg, status: 'read' } : msg
      ));

      if (selectedMessage?.id === messageId) {
        setSelectedMessage(prev => ({ ...prev, status: 'read' }));
      }

      showToast('Message marked as read');
      
    } catch (error) {
      console.error('Error marking as read:', error);
      showToast('Failed to update message', true);
    }
  };

  // Mark message as replied
  const markAsReplied = async (messageId) => {
    try {
      const { error } = await supabase
        .from('contact_messages')
        .update({ status: 'replied' })
        .eq('id', messageId);

      if (error) throw error;

      // Update local state
      setMessages(prev => prev.map(msg => 
        msg.id === messageId ? { ...msg, status: 'replied' } : msg
      ));

      if (selectedMessage?.id === messageId) {
        setSelectedMessage(prev => ({ ...prev, status: 'replied' }));
      }

      showToast('Message marked as replied');
      
    } catch (error) {
      console.error('Error marking as replied:', error);
      showToast('Failed to update message', true);
    }
  };

  // Delete message
  const deleteMessage = async (messageId) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        const { error } = await supabase
          .from('contact_messages')
          .delete()
          .eq('id', messageId);

        if (error) throw error;

        showToast('Message deleted successfully');
        
        // Update local state
        setMessages(prev => prev.filter(msg => msg.id !== messageId));
        
        if (selectedMessage?.id === messageId) {
          setSelectedMessage(null);
          setShowReplyForm(false);
        }
        
      } catch (error) {
        console.error('Error deleting message:', error);
        showToast('Failed to delete message', true);
      }
    }
  };

  // Send reply
  const sendReply = async () => {
    if (!replyText.trim()) {
      showToast('Please enter a reply message', true);
      return;
    }

    if (!selectedMessage) {
      showToast('No message selected', true);
      return;
    }

    setSendingReply(true);
    try {
      // Save reply in the message
      const { error } = await supabase
        .from('contact_messages')
        .update({ 
          status: 'replied',
          reply: replyText,
          replied_at: new Date().toISOString(),
          replied_by: user.id
        })
        .eq('id', selectedMessage.id);

      if (error) throw error;

      // Update status
      await markAsReplied(selectedMessage.id);

      showToast('Reply saved successfully!');
      setReplyText('');
      setShowReplyForm(false);
      
      // Update selected message
      setSelectedMessage(prev => ({
        ...prev,
        status: 'replied',
        reply: replyText,
        replied_at: new Date().toISOString(),
        replied_by: user.id
      }));
      
    } catch (error) {
      console.error('Error sending reply:', error);
      showToast('Failed to save reply', true);
    } finally {
      setSendingReply(false);
    }
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return '—';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get status badge color
  const getStatusColor = (status) => {
    switch (status) {
      case 'unread':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'read':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'replied':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  // Calculate statistics
  const stats = {
    total: messages.length,
    unread: messages.filter(m => m.status === 'unread').length,
    read: messages.filter(m => m.status === 'read').length,
    replied: messages.filter(m => m.status === 'replied').length,
    today: messages.filter(m => {
      const msgDate = new Date(m.created_at).toDateString();
      const today = new Date().toDateString();
      return msgDate === today;
    }).length
  };

  if (loading && messages.length === 0) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading contact messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen transition-colors duration-300">
      {/* Toast Notification */}
      {toast.show && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${
          toast.error ? 'bg-red-600 text-white' : 'bg-green-600 text-white'
        }`}>
          {toast.message}
        </div>
      )}

      {/* Main Content */}
      <main className="p-8">
        <header className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Contact Messages</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage and respond to customer inquiries</p>
            </div>
            <select 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Messages</option>
              <option value="unread">Unread</option>
              <option value="read">Read</option>
              <option value="replied">Replied</option>
            </select>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Messages</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.unread}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Unread</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.read}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Read</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.replied}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Replied</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
            <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">{stats.today}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Today</div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Messages List */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
              {messages.length === 0 ? (
                <div className="p-8 text-center text-gray-600 dark:text-gray-400">
                  <div className="text-5xl mb-4">📭</div>
                  <h3 className="text-xl font-semibold mb-2">No messages found</h3>
                  <p className="mb-4">No contact messages match the selected filter.</p>
                </div>
              ) : (
                <div className="overflow-y-auto max-h-[600px]">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`border-b border-gray-200 dark:border-gray-700 p-4 hover:bg-gray-50 dark:hover:bg-gray-750 cursor-pointer transition-colors ${
                        selectedMessage?.id === message.id ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                      }`}
                      onClick={() => {
                        setSelectedMessage(message);
                        setShowReplyForm(false);
                        if (message.status === 'unread') {
                          markAsRead(message.id);
                        }
                      }}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                              {message.name || 'No Name'}
                            </h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(message.status)}`}>
                              {message.status || 'unread'}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                            {message.email || 'No Email'}
                          </p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white mt-1">
                            {message.subject || 'No Subject'}
                          </p>
                        </div>
                        <div className="text-right text-xs text-gray-500 dark:text-gray-400">
                          {formatDate(message.created_at)}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                        {message.message || 'No message content'}
                      </p>
                      {message.reply && (
                        <div className="mt-2 p-2 bg-green-50 dark:bg-green-900/20 rounded text-xs">
                          <span className="font-medium">Replied:</span> {message.reply.substring(0, 100)}...
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Message Details & Reply Section */}
          <div className="space-y-6">
            {/* Selected Message Details */}
            {selectedMessage ? (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Message Details</h2>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedMessage.status)} mt-1 inline-block`}>
                      {selectedMessage.status || 'unread'}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedMessage(null);
                      setShowReplyForm(false);
                    }}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">From</label>
                    <p className="text-gray-900 dark:text-white font-medium">{selectedMessage.name || 'Not provided'}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{selectedMessage.email || 'Not provided'}</p>
                    {selectedMessage.user_id && (
                      <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                        User ID: {selectedMessage.user_id.substring(0, 8)}...
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Subject</label>
                    <p className="text-gray-900 dark:text-white">{selectedMessage.subject || 'No subject'}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date</label>
                    <p className="text-gray-600 dark:text-gray-400">{formatDate(selectedMessage.created_at)}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                    <div className="mt-2 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg whitespace-pre-wrap text-gray-900 dark:text-gray-200">
                      {selectedMessage.message || 'No message content'}
                    </div>
                  </div>

                  {selectedMessage.reply && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Your Reply</label>
                      <div className="mt-2 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg whitespace-pre-wrap text-gray-900 dark:text-green-200">
                        {selectedMessage.reply}
                      </div>
                      {selectedMessage.replied_at && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Replied on: {formatDate(selectedMessage.replied_at)}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Quick Actions */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                    {selectedMessage.status !== 'read' && selectedMessage.status !== 'replied' && (
                      <button
                        onClick={() => markAsRead(selectedMessage.id)}
                        className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                      >
                        Mark as Read
                      </button>
                    )}
                    {selectedMessage.status !== 'replied' && !showReplyForm && (
                      <button
                        onClick={() => setShowReplyForm(true)}
                        className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
                      >
                        Reply to Message
                      </button>
                    )}
                    {selectedMessage.status !== 'replied' && (
                      <button
                        onClick={() => markAsReplied(selectedMessage.id)}
                        className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-medium transition-colors"
                      >
                        Mark as Replied
                      </button>
                    )}
                    <button
                      onClick={() => deleteMessage(selectedMessage.id)}
                      className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
                <div className="text-5xl mb-4">📨</div>
                <h3 className="text-xl font-semibold mb-2">Select a Message</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Click on a message from the list to view details and reply
                </p>
              </div>
            )}

            {/* Reply Form */}
            {selectedMessage && selectedMessage.status !== 'replied' && showReplyForm && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Reply to {selectedMessage.name}</h3>
                  <button
                    onClick={() => setShowReplyForm(false)}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    ✕
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Reply *</label>
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Type your reply here..."
                      rows="4"
                      className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 p-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
                      required
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setShowReplyForm(false);
                        setReplyText('');
                      }}
                      className="flex-1 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={sendReply}
                      disabled={sendingReply || !replyText.trim()}
                      className="flex-1 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                    >
                      {sendingReply ? (
                        <>
                          <span>Saving...</span>
                          <div className="ml-2 w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        </>
                      ) : (
                        'Send Reply'
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                    * Required field. This will mark the message as replied and save your response.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contacts;