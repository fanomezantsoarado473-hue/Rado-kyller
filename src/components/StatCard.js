import React from 'react';

const StatCard = ({ title, value, percentage, icon: IconComponent, bgColorClass, textColorClass }) => {
  return (
    <div className={`p-6 rounded-lg shadow-md ${bgColorClass} text-white flex items-center justify-between`}>
      <div>
        <h3 className="text-sm font-medium opacity-80">{title}</h3>
        <p className="text-3xl font-bold mt-1">{value}</p>
        <p className={`text-xs mt-2 ${textColorClass}`}>{percentage} par rapport au mois dernier</p>
      </div>
      {IconComponent && <IconComponent className="h-12 w-12 opacity-60" />}
    </div>
  );
};

export default StatCard;