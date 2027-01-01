'use client';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-TinyMotor-bg">
      <section className="pt-24 pb-12 border-b border-TinyMotor-border">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <h1 className="mb-6">About MiniMotor</h1>
          <p className="text-xl text-TinyMotor-secondary-text leading-relaxed">
            We&apos;re obsessed with two things: the precision of full-scale automotive detailing and the art of capturing those machines in miniature perfection.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-4xl mx-auto space-y-12">
          <div>
            <h2 className="text-3xl font-bold text-TinyMotor-text mb-4">The Story</h2>
            <p className="text-TinyMotor-secondary-text leading-relaxed mb-4">
              MiniMotor started with a simple obsession: creating the finest miniature replicas of automotive legends. What began as a passion project evolved into a full-scale detailing operation, where every model gets the same precision treatment as full-size vehicles.
            </p>
            <p className="text-TinyMotor-secondary-text leading-relaxed">
              Each car in our collection tells a story of meticulous craftsmanship. From paint correction to ceramic coating application, we apply professional detailing techniques to scale models with microscopic attention to detail.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-TinyMotor-text mb-4">Our Craft</h2>
            <p className="text-TinyMotor-secondary-text leading-relaxed mb-4">
              We believe that size doesn&apos;t diminish the importance of quality. Using professional-grade materials and macro photography techniques, every detail—from paint finish to wheel trim—receives the reverence it deserves.
            </p>
            <p className="text-TinyMotor-secondary-text leading-relaxed">
              Our process combines traditional automotive detailing expertise with scale model precision. The result? Collectible pieces that rival the craftsmanship of full-size vehicles.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-TinyMotor-text mb-4">Why We Do It</h2>
            <p className="text-TinyMotor-secondary-text leading-relaxed">
              For collectors, enthusiasts, and those who love fine craftsmanship. These aren&apos;t toys—they&apos;re investments in artistry. Each model is a celebration of automotive design, finished to museum standards.
            </p>
          </div>

          <div className="border-t border-b border-TinyMotor-border py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-3xl font-bold text-TinyMotor-accent">6+</p>
                <p className="text-sm text-TinyMotor-secondary-text mt-2">Featured Models</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-TinyMotor-accent">100%</p>
                <p className="text-sm text-TinyMotor-secondary-text mt-2">Hand-Detailed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-TinyMotor-accent">1:24</p>
                <p className="text-sm text-TinyMotor-secondary-text mt-2">Scale Precision</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-TinyMotor-accent">∞</p>
                <p className="text-sm text-TinyMotor-secondary-text mt-2">Passion</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-TinyMotor-text mb-8">Get in Touch</h2>
          <p className="text-TinyMotor-secondary-text mb-6">
            Interested in learning more about our collection, custom detailing services, or commission work? We&apos;d love to hear from you.
          </p>
          <a href="mailto:hello@TinyMotor" className="button-primary inline-block">
            hello@TinyMotor →
          </a>
        </div>
      </section>
    </div>
  );
}

