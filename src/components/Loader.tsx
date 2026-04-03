
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      <p className="text-lg text-gray-700 font-medium">მიმდინარეობს ანალიზი...</p>
    </div>
  );
};

export default Loader;
