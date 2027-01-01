import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-xs md:text-sm font-semibold text-TinyMotor-secondary-text tracking-widest uppercase">
                THE ART OF AUTOMOTIVE DETAILING
              </p>
              <h1 className="text-TinyMotor-text">
                TinyMotor<span className="text-TinyMotor-accent">.</span>Drive
              </h1>
              <p className="text-lg md:text-xl text-TinyMotor-secondary-text leading-relaxed">
                A showcase of meticulously detailed model cars and the passion behind every finish.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/collection" className="button-primary">
                Explore Collection
              </Link>
              <Link href="/videos" className="button-secondary">
                Watch the Process
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div style={{ position: 'relative', width: '100%', height: '400px' }}>
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=800&fit=crop"
              alt="Premium model sports car"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

