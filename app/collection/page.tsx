'use client';

import Link from 'next/link';
import { useState } from 'react';
import { cars } from '@/data/cars';

export default function CollectionPage() {
  const [search, setSearch] = useState('');
  const [manufacturerFilter, setManufacturerFilter] = useState('');

  const manufacturers = ['Porsche', 'Ferrari', 'BMW', 'Mercedes', 'Nissan', 'Lamborghini'];

  const filtered = cars.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(search.toLowerCase());
    const matchesManufacturer = !manufacturerFilter || car.manufacturer === manufacturerFilter;
    return matchesSearch && matchesManufacturer;
  });

  return (
    <div className="min-h-screen bg-TinyMotor-bg">
      <section className="section-padding border-b border-TinyMotor-border">
        <div className="max-w-7xl mx-auto">
          <h1 className="mb-4">Our Collection</h1>
          <p className="text-lg text-TinyMotor-secondary-text max-w-2xl">
            Explore the miniature machines, each finished with care and attention to detail.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="mb-12 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-TinyMotor-text">Search by name</label>
              <input
                type="text"
                placeholder="Search cars..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-3 border border-TinyMotor-border rounded-lg bg-white text-TinyMotor-text placeholder-TinyMotor-secondary-text focus:outline-none focus:border-TinyMotor-accent transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-TinyMotor-text">Manufacturer</label>
              <select
                value={manufacturerFilter}
                onChange={(e) => setManufacturerFilter(e.target.value)}
                className="w-full px-4 py-3 border border-TinyMotor-border rounded-lg bg-white text-TinyMotor-text focus:outline-none focus:border-TinyMotor-accent transition-colors"
              >
                <option value="">All Manufacturers</option>
                {manufacturers.map(mfr => (
                  <option key={mfr} value={mfr}>{mfr}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((car) => (
                <Link key={car.id} href={`/collection/${car.id}`}>
                  <div className="card-hover group cursor-pointer">
                    <div style={{ position: 'relative', width: '100%', height: '280px', marginBottom: '24px', borderRadius: '12px', overflow: 'hidden' }}>
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-TinyMotor-secondary-text uppercase tracking-widest mb-1">
                          {car.manufacturer} • {car.scale}
                        </p>
                        <h3 className="text-TinyMotor-text">{car.name}</h3>
                      </div>
                      <p className="text-sm text-TinyMotor-secondary-text">
                        {car.description}
                      </p>
                      <span className="text-sm font-medium text-TinyMotor-accent">
                        View Details →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-TinyMotor-secondary-text">
                No cars found matching your filters.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

