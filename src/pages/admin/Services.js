import React, { useState, useEffect } from 'react';
import { supabase } from '../../utils/supabase';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newService, setNewService] = useState({
    name: '',
    description: '',
    cost: ''
  });
  const [editingService, setEditingService] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', error: false });

  // Toast notification
  const showToast = (message, isError = false) => {
    setToast({ show: true, message, error: isError });
    setTimeout(() => setToast({ show: false, message: '', error: false }), 3000);
  };

  // Load services
  useEffect(() => {
    const loadServices = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('services')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        
        setServices(data || []);
      } catch (error) {
        console.error('Error loading services:', error);
        showToast('Failed to load services', true);
      } finally {
        setLoading(false);
      }
    };

    loadServices();
  }, []);

  // Handle input change for new service
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewService(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle edit input change
  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditingService(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Add new service
  const handleAddService = async () => {
    const { name, description, cost } = newService;
    
    if (!name.trim()) {
      showToast('Please enter a service name', true);
      return;
    }

    try {
      const serviceData = {
        name: name.trim(),
        description: description.trim() || null,
        cost: cost ? parseFloat(cost) : null
      };

      const { error } = await supabase
        .from('services')
        .insert([serviceData]);

      if (error) throw error;

      // Show success
      showToast('✅ Service added successfully!');
      
      // Clear form
      setNewService({ name: '', description: '', cost: '' });
      
      // Reload services
      const { data } = await supabase
        .from('services')
        .select('*')
        .order('created_at', { ascending: false });
      
      setServices(data || []);
      
    } catch (error) {
      console.error('Error adding service:', error);
      showToast('Failed to add service', true);
    }
  };

  // Start editing service
  const startEditService = (service) => {
    setEditingService({ ...service });
  };

  // Save edited service
  const saveEditService = async () => {
    if (!editingService?.name?.trim()) {
      showToast('Please enter a service name', true);
      return;
    }

    try {
      const updateData = {
        name: editingService.name.trim(),
        description: editingService.description?.trim() || null,
        cost: editingService.cost ? parseFloat(editingService.cost) : null
      };

      const { error } = await supabase
        .from('services')
        .update(updateData)
        .eq('id', editingService.id);

      if (error) throw error;

      showToast('Service updated successfully');
      
      // Cancel edit mode
      setEditingService(null);
      
      // Reload services
      const { data } = await supabase
        .from('services')
        .select('*')
        .order('created_at', { ascending: false });
      
      setServices(data || []);
      
    } catch (error) {
      console.error('Error updating service:', error);
      showToast('Failed to update service', true);
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingService(null);
  };

  // Delete service
  const handleDeleteService = async (service) => {
    if (window.confirm(`Are you sure you want to delete "${service.name}"?`)) {
      try {
        const { error } = await supabase
          .from('services')
          .delete()
          .eq('id', service.id);

        if (error) throw error;

        showToast('Service deleted successfully');
        
        // Update local state
        setServices(prev => prev.filter(s => s.id !== service.id));
        
      } catch (error) {
        console.error('Error deleting service:', error);
        showToast('Failed to delete service', true);
      }
    }
  };

  // Format cost to display
  const formatCost = (cost) => {
    if (cost === null || cost === undefined) return '—';
    return `$${parseFloat(cost).toFixed(2)}`;
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen transition-colors duration-300">
      {/* Toast Notification */}
      {toast.show && (
        <div className={`fixed bottom-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${
          toast.error ? 'bg-red-600 text-white' : 'bg-green-600 text-white'
        }`}>
          {toast.message}
        </div>
      )}

      {/* Main Content */}
      <main className="p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Manage Services</h1>
          <p className="text-gray-600 dark:text-gray-400">Add, edit, and manage air conditioning services</p>
        </header>

        {/* Add Service Form */}
        <div className="mb-8 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Add New Service</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Service Name *
              </label>
              <input 
                type="text"
                name="name"
                value={newService.name}
                onChange={handleInputChange}
                placeholder="AC Installation"
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                  bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Description (Optional)
              </label>
              <input 
                type="text"
                name="description"
                value={newService.description}
                onChange={handleInputChange}
                placeholder="Complete AC unit installation"
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                  bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Cost (Optional)
              </label>
              <input 
                type="number"
                name="cost"
                value={newService.cost}
                onChange={handleInputChange}
                placeholder="0.00"
                step="0.01"
                min="0"
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                  bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <button
            onClick={handleAddService}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold 
              transition-all duration-200 hover:scale-105 flex items-center justify-center gap-2"
          >
            <span>+</span>
            <span>Add Service</span>
          </button>
        </div>

        {/* Services Table */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="mt-2 text-gray-600 dark:text-gray-400">Loading services...</p>
            </div>
          ) : services.length === 0 ? (
            <div className="p-8 text-center text-gray-600 dark:text-gray-400">
              No services found. Add your first service above!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="py-4 px-6 text-left font-semibold">Service Name</th>
                    <th className="py-4 px-6 text-left font-semibold">Description</th>
                    <th className="py-4 px-6 text-left font-semibold">Cost</th>
                    <th className="py-4 px-6 text-left font-semibold">Created</th>
                    <th className="py-4 px-6 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((service) => (
                    <React.Fragment key={service.id}>
                      {/* Edit Mode */}
                      {editingService?.id === service.id ? (
                        <tr className="bg-blue-50 dark:bg-blue-900/20 border-t border-gray-200 dark:border-gray-700">
                          <td className="py-4 px-6">
                            <input
                              type="text"
                              name="name"
                              value={editingService.name}
                              onChange={handleEditInputChange}
                              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded 
                                bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                          </td>
                          <td className="py-4 px-6">
                            <input
                              type="text"
                              name="description"
                              value={editingService.description || ''}
                              onChange={handleEditInputChange}
                              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded 
                                bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                          </td>
                          <td className="py-4 px-6">
                            <input
                              type="number"
                              name="cost"
                              value={editingService.cost || ''}
                              onChange={handleEditInputChange}
                              step="0.01"
                              min="0"
                              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded 
                                bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                          </td>
                          <td className="py-4 px-6 text-gray-600 dark:text-gray-400">
                            {formatDate(service.created_at)}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex gap-2">
                              <button
                                onClick={saveEditService}
                                className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
                              >
                                Save
                              </button>
                              <button
                                onClick={cancelEdit}
                                className="px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-colors"
                              >
                                Cancel
                              </button>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        /* View Mode */
                        <tr className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
                          <td className="py-4 px-6">
                            <div className="font-medium text-gray-900 dark:text-white">
                              {service.name}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              ID: {service.id.substring(0, 8)}...
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-600 dark:text-gray-400">
                            {service.description || '—'}
                          </td>
                          <td className="py-4 px-6 font-medium">
                            {formatCost(service.cost)}
                          </td>
                          <td className="py-4 px-6 text-gray-600 dark:text-gray-400">
                            {formatDate(service.created_at)}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex gap-2">
                              <button
                                onClick={() => startEditService(service)}
                                className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteService(service)}
                                className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Stats Summary */}
        {services.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                {services.length}
              </div>
              <div className="text-gray-600 dark:text-gray-400">Total Services</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                {services.filter(s => s.cost && s.cost > 0).length}
              </div>
              <div className="text-gray-600 dark:text-gray-400">Paid Services</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                {services.filter(s => !s.cost || s.cost === 0).length}
              </div>
              <div className="text-gray-600 dark:text-gray-400">Free Services</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                ${services.reduce((total, s) => total + (parseFloat(s.cost) || 0), 0).toFixed(2)}
              </div>
              <div className="text-gray-600 dark:text-gray-400">Total Value</div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Services;