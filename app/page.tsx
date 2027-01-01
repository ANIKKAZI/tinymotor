import Link from 'next/link';
import { cars } from '@/data/cars';

const studioImages = [
  { src: cars[0].image, alt: 'Porsche model in studio light', label: '01 / FORM' },
  { src: cars[1].image, alt: 'Ferrari model detail', label: '02 / FINISH' },
  { src: cars[2].image, alt: 'BMW model close-up', label: '03 / DETAIL' },
];

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[#f7f7f7]">
        <div className="mx-auto grid max-w-7xl items-end gap-10 px-4 pb-14 pt-16 md:grid-cols-[1.05fr_.95fr] md:px-8 md:pb-24 md:pt-24">
          <div><p className="mb-6 text-xs font-semibold uppercase tracking-[.28em] text-TinyMotor-accent">A miniature automotive studio</p><h1 className="max-w-3xl text-TinyMotor-text">Cars, reduced to their most beautiful details.</h1><p className="mt-7 max-w-xl text-lg leading-relaxed text-TinyMotor-secondary-text">MiniMotor is a visual journal of model cars, patient hands, and the small decisions that turn a replica into a collectible.</p><div className="mt-9 flex flex-wrap gap-4"><Link href="/videos" className="button-primary">Watch the process</Link><Link href="/collection" className="button-secondary">Enter the collection</Link></div></div>
          <div className="relative h-[360px] md:h-[470px]"><img src={cars[0].image} alt="Porsche model car under studio light" className="h-full w-full rounded-2xl object-cover" /><span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-2 text-xs font-semibold uppercase tracking-widest">Studio note / 001</span></div>
        </div>
      </section>
      <section className="section-padding"><div className="mx-auto max-w-7xl"><div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[.25em] text-TinyMotor-accent">The gallery</p><h2>Observed in miniature.</h2></div><p className="max-w-sm text-sm leading-relaxed text-TinyMotor-secondary-text">A rotating selection of forms, finishes, and close-up studies from the workbench.</p></div><div className="grid grid-cols-1 gap-6 md:grid-cols-3">{studioImages.map((image, index) => <figure key={image.src} className={index === 1 ? 'md:mt-16' : ''}><div className="h-[340px] overflow-hidden rounded-2xl bg-TinyMotor-bg-light"><img src={image.src} alt={image.alt} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" /></div><figcaption className="mt-4 text-xs font-semibold tracking-[.2em] text-TinyMotor-secondary-text">{image.label}</figcaption></figure>)}</div></div></section>
      <section className="section-padding bg-[#f7f7f7]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between gap-5"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[.25em] text-TinyMotor-accent">Moving studies</p><h2>See the work in motion.</h2></div><Link href="/videos" className="hidden text-sm font-semibold underline decoration-TinyMotor-accent decoration-2 underline-offset-8 md:block">All videos →</Link></div>
          <div className="grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
            <div className="overflow-hidden rounded-2xl bg-black"><div className="aspect-video"><iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0" title="Model car studio video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div></div>
            <div className="flex flex-col justify-between rounded-2xl bg-white p-7"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-TinyMotor-secondary-text">Film / 001</p><h3 className="mt-5 text-2xl">A slower look at the finish.</h3><p className="mt-4 text-sm leading-relaxed text-TinyMotor-secondary-text">Reference footage, studio light, and the details that disappear when a model is only seen at a glance.</p></div><Link href="/videos" className="mt-8 text-sm font-semibold text-TinyMotor-accent">Explore the video room →</Link></div>
          </div>
        </div>
      </section>
      <section className="section-padding border-y border-TinyMotor-border bg-[#171717] text-white"><div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[.8fr_1.2fr]"><div><p className="mb-4 text-xs font-semibold uppercase tracking-[.25em] text-[#ff7772]">From the workbench</p><h2 className="text-white">Every finish has a story.</h2></div><div><p className="max-w-xl text-lg leading-relaxed text-white/65">From surface preparation to the final macro shot, follow the process behind the models in the studio.</p><Link href="/detailing" className="mt-7 inline-flex text-sm font-semibold text-white underline decoration-[#E53935] decoration-2 underline-offset-8">See before &amp; after studies →</Link></div></div></section>
    </main>
  );
}

