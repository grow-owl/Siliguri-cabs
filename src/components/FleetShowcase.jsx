import React, { useState, useEffect } from 'react';
import { fleetData } from '../data/fleet';
import { Users, Briefcase, CheckCircle2, Car } from 'lucide-react';

function FleetCard({ car }) {
  const imageList = car.images && car.images.length > 0 ? car.images : [car.image];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (imageList.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % imageList.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [imageList.length]);

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-cream-dark/60 hover:border-gold shadow-luxury hover:shadow-luxury-hover transition-all duration-300 flex flex-col group">
      {/* Image & Badge (edge-to-edge) */}
      <div className="relative h-52 w-full overflow-hidden bg-cream border-b border-cream-dark/40">
        {imageList.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt={`${car.category} — ${car.models}`}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-700 ease-out ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />
        ))}

        <span className="absolute top-3 right-3 z-10 bg-charcoal/85 backdrop-blur-md border border-white/20 text-gold-accent text-[10px] font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wider">
          {car.badge}
        </span>

        {imageList.length > 1 && (
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 bg-black/35 backdrop-blur-sm px-2 py-1 rounded-full">
            {imageList.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-4 bg-emerald-400' : 'w-1.5 bg-white/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Specs */}
      <div className="p-5 flex-1">
        <div className="mb-3 pb-3 border-b border-cream-dark/50">
          <span className="text-xs font-medium text-emerald-700 block">{car.models}</span>
          <h3 className="font-heading text-xl font-bold text-charcoal mt-0.5">{car.category}</h3>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs text-charcoal-light pb-4 border-b border-cream-dark/50">
          <div className="flex items-center space-x-1.5 bg-cream px-2.5 py-1.5 rounded-lg font-medium">
            <Users className="w-3.5 h-3.5 text-gold-dark shrink-0" />
            <span className="truncate">{car.capacity}</span>
          </div>
          <div className="flex items-center space-x-1.5 bg-cream px-2.5 py-1.5 rounded-lg font-medium">
            <Briefcase className="w-3.5 h-3.5 text-gold-dark shrink-0" />
            <span className="truncate">{car.luggage.split('+')[0]}</span>
          </div>
        </div>

        <p className="mt-3 text-xs text-charcoal/70 italic">
          {car.idealFor}
        </p>

        {/* Features */}
        <div className="mt-4 space-y-2">
          {car.features.map((feat, i) => (
            <div key={i} className="flex items-start space-x-2 text-[12px] text-charcoal/85">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FleetShowcase() {
  return (
    <section id="fleet" className="py-16 sm:py-24 bg-cream-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-gold/15 text-gold-dark font-semibold text-xs tracking-wider uppercase mb-3">
            <Car className="w-3.5 h-3.5" />
            <span>Well-Maintained Vehicles</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
            Our Premium Travel Fleet
          </h2>
          <p className="mt-2 text-sm sm:text-base text-charcoal-light font-normal">
            Clean, AC vehicles tailored for hill roads, group travel, and luggage space.
          </p>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {fleetData.map((car) => (
            <FleetCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
}
