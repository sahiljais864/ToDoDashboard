import React from 'react';

const ErrorMessage = ({ error, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="text-6xl text-red-500 mb-4">⚠️</div>
      <h2 className="text-2xl font-bold text-red-600 mb-4 text-center">
        Oops! Something went wrong
      </h2>
      <p className="text-gray-600 text-center max-w-md mb-6">
        {error || 'Failed to load tasks. Please try again.'}
      </p>
      {onRetry && (
        <button 
          onClick={onRetry}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          🔄 Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
