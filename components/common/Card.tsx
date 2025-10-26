
import React from 'react';

interface CardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, icon, children }) => {
  return (
    <div className="bg-slate-800/50 rounded-lg shadow-lg ring-1 ring-slate-700">
      <div className="px-6 py-4 border-b border-slate-700 flex items-center space-x-3">
        <div className="text-cyan-400">
          {icon}
        </div>
        <h2 className="text-lg font-semibold text-slate-100">{title}</h2>
      </div>
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};

export default Card;
