'use client';

export default function VideosPage() {
  const videos = [
    {
      id: 1,
      title: 'Detailing Masterclass: Paint Preparation',
      description: 'Watch as we meticulously prepare the surface for ceramic coating. Full close-up macro photography.',
      thumbnail: 'https://images.unsplash.com/photo-1486262715619-3fee096d9e6d?w=800&q=80',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      duration: '12:34',
    },
    {
      id: 2,
      title: 'Ceramic Coating Application Process',
      description: 'Follow the complete 5-step ceramic coating process with professional techniques and insider tips.',
      thumbnail: 'https://images.unsplash.com/photo-1486262715619-3fee096d9e6d?w=800&q=80',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      duration: '15:47',
    },
    {
      id: 3,
      title: 'Final Finish Reveal & Photography',
      description: 'The grand finale: studio lighting, macro photography, and the pristine reveal of our finished models.',
      thumbnail: 'https://images.unsplash.com/photo-1486262715619-3fee096d9e6d?w=800&q=80',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      duration: '8:22',
    },
  ];

  return (
    <div className="min-h-screen bg-TinyMotor-bg">
      <section className="section-padding border-b border-TinyMotor-border">
        <div className="max-w-7xl mx-auto">
          <h1 className="mb-4">Video Showroom</h1>
          <p className="text-lg text-TinyMotor-secondary-text max-w-2xl">
            Watch the craft: Behind-the-scenes detailing processes, macro photography, and the transformation of our collection.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
              <div key={video.id} className="card-hover group cursor-pointer">
                <div className="relative h-48 mb-6 bg-TinyMotor-border rounded-lg overflow-hidden group-hover:scale-105 transition-transform duration-500">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                    <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <div>
                  <h3 className="text-TinyMotor-text mb-2">{video.title}</h3>
                  <p className="text-sm text-TinyMotor-secondary-text">
                    {video.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Video Player Section */}
      <section className="section-padding border-t border-TinyMotor-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-TinyMotor-text mb-8">Featured: Detailing Process</h2>
          <div className="relative w-full" style={{ paddingBottom: '56.25%', height: 0 }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0"
              title="Featured Video"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            />
            <p className="mt-4 text-sm text-TinyMotor-secondary-text">If the player is blocked by your browser, <a className="text-TinyMotor-accent underline" href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noreferrer">open the car video on YouTube</a>.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

