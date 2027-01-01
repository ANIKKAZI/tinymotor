'use client';

import { useState } from 'react';
import { cars } from '@/data/cars';

export default function DetailingPage() {
  const [beforeAfter, setBeforeAfter] = useState<{ [key: number]: number }>({
    1: 50,
    2: 50,
    3: 50,
  });

  const comparisons = [
    {
      id: 1,
      title: 'Porsche 911 GT3 — Paint Correction',
      before: cars[0].image,
      after: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85',
      description: 'Complete swirl mark removal and paint depth enhancement',
    },
    {
      id: 2,
      title: 'Ferrari F8 Tributo — Full Detail & Ceramic Coat',
      before: cars[1].image,
      after: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&w=1200&q=85',
      description: 'Multi-stage correction with professional-grade ceramic protection',
    },
    {
      id: 3,
      title: 'BMW M4 — Macro Detailing Process',
      before: cars[2].image,
      after: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=85',
      description: 'Precision hand-detailing with ceramic nano-coating application',
    },
  ];

  const handleSliderChange = (id: number, value: number) => {
    setBeforeAfter(prev => ({
      ...prev,
      [id]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-TinyMotor-bg">
      <section className="section-padding border-b border-TinyMotor-border">
        <div className="max-w-7xl mx-auto">
          <h1 className="mb-4">Our Detailing Process</h1>
          <p className="text-lg text-TinyMotor-secondary-text max-w-2xl">
            See the transformation. Drag the slider to explore the before and after of our most intricate detailing projects.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto space-y-16">
          {comparisons.map((comparison) => (
            <div key={comparison.id} className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-TinyMotor-text mb-2">{comparison.title}</h2>
                <p className="text-TinyMotor-secondary-text">{comparison.description}</p>
              </div>

              {/* Before/After Slider */}
              <div className="relative h-[360px] md:h-[500px] rounded-2xl overflow-hidden bg-TinyMotor-bg-light group cursor-ew-resize">
                {/* Before Image */}
                <div className="absolute inset-0">
                  <img
                    src={comparison.before}
                    alt="Before"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* After Image with clip */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${beforeAfter[comparison.id]}%` }}
                >
                  <img
                    src={comparison.after}
                    alt="After"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>

                {/* Slider Handle */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-TinyMotor-accent"
                  style={{ left: `${beforeAfter[comparison.id]}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-TinyMotor-accent text-white px-3 py-2 rounded text-xs font-semibold whitespace-nowrap">
                    {beforeAfter[comparison.id] > 50 ? 'AFTER' : 'BEFORE'}
                  </div>
                </div>

                {/* Invisible Input Range */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={beforeAfter[comparison.id]}
                  onChange={(e) => handleSliderChange(comparison.id, parseFloat(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                />

                {/* Labels */}
                <div className="absolute top-4 left-4 text-white text-xs font-semibold uppercase tracking-widest bg-black/40 px-3 py-1 rounded">
                  Before
                </div>
                <div className="absolute top-4 right-4 text-white text-xs font-semibold uppercase tracking-widest bg-black/40 px-3 py-1 rounded">
                  After
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding border-t border-TinyMotor-border bg-TinyMotor-bg-light">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-TinyMotor-text mb-12">Our 4-Step Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Assessment', desc: 'Detailed inspection and paint depth measurement' },
              { step: '02', title: 'Preparation', desc: 'Deep clean and surface decontamination' },
              { step: '03', title: 'Correction', desc: 'Multi-stage polishing and swirl mark removal' },
              { step: '04', title: 'Protection', desc: 'Premium ceramic coating and final polish' },
            ].map((item) => (
              <div key={item.step} className="space-y-3">
                <p className="text-4xl font-bold text-TinyMotor-accent">{item.step}</p>
                <h3 className="text-TinyMotor-text font-semibold">{item.title}</h3>
                <p className="text-sm text-TinyMotor-secondary-text">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

