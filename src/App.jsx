import React from "react";
import { Phone, Clock, MapPin, Instagram } from "lucide-react";
import Hero from "./components/Hero";
import MenuCard from "./components/MenuCard";
import { menuData } from "./data/menu";

function App() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
      {/* Top Contact Info */}
      <div className="bg-stone-900 text-stone-400 py-2 px-4 text-xs md:text-sm flex justify-between items-center border-b border-stone-800">
        <div className="flex gap-4">
          <span className="flex items-center gap-1">
            <Clock size={14} /> Opens 9:30 AM
          </span>
          <span className="flex items-center gap-1">
            <MapPin size={14} /> Osu, Accra
          </span>
        </div>
        <a href="tel:0242984828" className="hover:text-white transition">
          024 298 4828
        </a>
      </div>

      <Hero />

      {/* Menu Section */}
      <section className="max-w-6xl mx-auto py-20 px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4 text-stone-800">Our Menu</h2>
          <div className="h-1 w-20 bg-orange-600 mx-auto"></div>
          <p className="mt-4 text-stone-500">
            Authentic Ivorian & African Flavors
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuData.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Footer / CTA */}
      <footer className="bg-stone-100 py-12 border-t border-stone-200">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-serif mb-4">
            Chez Clarisse Mama Africa
          </h3>
          <p className="text-stone-500 mb-6">At Osu behind Ecobank, Accra</p>
          <div className="flex justify-center gap-6">
            <button className="text-stone-400 hover:text-orange-600 transition">
              <Instagram size={24} />
            </button>
          </div>
          <p className="mt-8 text-xs text-stone-400">
            © 2026 SnapHaus Media. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
