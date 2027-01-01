import Link from 'next/link';
import { cars } from '@/data/cars';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return cars.map((car) => ({ id: car.id }));
}

export default async function CarDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const car = cars.find(c => c.id === id);

  if (!car) {
    notFound();
  }

  const related = cars.filter(c => c.id !== car.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-tinymotor-bg">
      {/* Hero Section */}
      <section className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <Link href="/collection" className="text-sm text-tinymotor-secondary-text hover:text-tinymotor-accent transition-colors mb-8 inline-block">
            ← Back to Collection
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Image */}
            <div style={{ position: 'relative', width: '100%', height: '500px', borderRadius: '12px', overflow: 'hidden' }}>
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div>
                <p className="text-xs text-tinymotor-secondary-text uppercase tracking-widest mb-2">
                  {car.manufacturer}
                </p>
                <h1 className="text-tinymotor-text">{car.name}</h1>
                <p className="text-lg text-tinymotor-secondary-text mt-3">{car.description}</p>
              </div>

              <div className="border-t border-b border-tinymotor-border py-6 space-y-4">
                <div>
                  <p className="text-xs text-tinymotor-secondary-text uppercase tracking-widest mb-1">Scale</p>
                  <p className="text-tinymotor-text font-medium">{car.scale}</p>
                </div>
                <div>
                  <p className="text-xs text-tinymotor-secondary-text uppercase tracking-widest mb-1">Finish</p>
                  <p className="text-tinymotor-text font-medium">{car.finish}</p>
                </div>
                <div>
                  <p className="text-xs text-tinymotor-secondary-text uppercase tracking-widest mb-1">Details</p>
                  <p className="text-tinymotor-text font-medium">{car.details}</p>
                </div>
              </div>

              <p className="text-sm text-tinymotor-secondary-text leading-relaxed">
                Hand-detailed with meticulous attention to precision. This model represents the pinnacle of miniature automotive craftsmanship, featuring every detail from the original design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Cars */}
      <section className="section-padding border-t border-tinymotor-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-tinymotor-text mb-10">Explore More</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((relatedCar) => (
              <Link key={relatedCar.id} href={`/collection/${relatedCar.id}`}>
                <div className="card-hover group cursor-pointer">
                  <div style={{ position: 'relative', width: '100%', height: '250px', marginBottom: '24px', borderRadius: '12px', overflow: 'hidden' }}>
                    <img
                      src={relatedCar.image}
                      alt={relatedCar.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-tinymotor-secondary-text uppercase tracking-widest mb-1">
                      {relatedCar.manufacturer}
                    </p>
                    <h3 className="text-tinymotor-text">{relatedCar.name}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
