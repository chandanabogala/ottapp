import React from 'react';

const Spinner = ({ size = 'medium', className = '' }) => {
  const sizeClasses = {
    small: 'w-6 h-6 border-2',
    medium: 'w-12 h-12 border-4',
    large: 'w-18 h-18 border-4',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`${sizeClasses[size]} border-t-accent border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin`}
        style={{ borderColor: '#E50914 transparent transparent transparent', animationDuration: '0.8s' }}
      ></div>
    </div>
  );
};

export default Spinner;
