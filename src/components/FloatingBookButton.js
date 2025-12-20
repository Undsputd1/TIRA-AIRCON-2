import React from 'react';

function FloatingBookButton() {
  return (
    <button 
      className="book-btn"
      onClick={() => window.location.href = '/service'}
    >
      📅 Book Service
    </button>
  );
}

export default FloatingBookButton;