import React from 'react';

const Logo = () => {
  return (
    <div className="flex items-center space-x-2">
      <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
        <span className="text-white font-bold text-lg">LV</span>
      </div>
      <span className="font-display font-bold text-2xl text-gray-900 dark:text-white">
        Lab<span className="text-primary-600 dark:text-secondary-400">Vault</span>
      </span>
    </div>
  );
};

export default Logo;
