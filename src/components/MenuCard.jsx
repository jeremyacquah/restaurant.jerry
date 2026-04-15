import React from "react";
import { Star } from "lucide-react";

const MenuCard = ({ item }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition duration-300 relative">
      {item.popular && (
        <span className="absolute -top-3 left-4 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
          <Star size={12} fill="currentColor" /> Popular
        </span>
      )}
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-bold text-stone-800">{item.name}</h3>
        <span className="text-orange-700 font-semibold">{item.price}</span>
      </div>
      <p className="text-stone-500 text-sm leading-relaxed">
        {item.description}
      </p>
    </div>
  );
};

export default MenuCard;
