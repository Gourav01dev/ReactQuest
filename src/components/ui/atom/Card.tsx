import React from "react";

const Card: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <div className="bg-gray-100 rounded-2xl p-4 shadow-md h-40 flex items-center justify-center">
      {children || <p className="text-gray-400"></p>}
    </div>
  );
};

export default Card;
