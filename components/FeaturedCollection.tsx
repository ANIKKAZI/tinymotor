'use client';

import Link from 'next/link';
import { cars } from '@/data/cars';

export default function FeaturedCollection() {
  const featured = cars.filter(car => car.featured);

  return (
    <section className="section-padding bg-TinyMotor-bg">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="mb-4">Featured Collection</h2>
          <p className="text-lg text-TinyMotor-secondary-text max-w-2xl">
            A closer look at the machines we&apos;ve brought to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((car) => (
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
                  <p className="text-sm text-TinyMotor-secondary-text leading-relaxed">
                    {car.description}
                  </p>
                  <div className="pt-2">
                    <span className="text-sm font-medium text-TinyMotor-accent hover:text-TinyMotor-text transition-colors">
                      View Details →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/collection" className="button-secondary inline-block">
            View All Cars
          </Link>
        </div>
      </div>
    </section>
  );
}

