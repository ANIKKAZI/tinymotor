import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-rematch-border bg-rematch-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="text-xl font-bold font-geometric">
              Rematch<span className="text-rematch-accent">.</span>Drive
            </div>
            <p className="text-sm text-rematch-secondary-text leading-relaxed">
              Showcasing meticulously detailed model cars and the passion behind every finish.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="font-semibold text-rematch-text">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-rematch-secondary-text hover:text-rematch-accent transition-colors">Home</Link></li>
              <li><Link href="/collection" className="text-rematch-secondary-text hover:text-rematch-accent transition-colors">Collection</Link></li>
              <li><Link href="/videos" className="text-rematch-secondary-text hover:text-rematch-accent transition-colors">Videos</Link></li>
              <li><Link href="/about" className="text-rematch-secondary-text hover:text-rematch-accent transition-colors">About</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-semibold text-rematch-text">Follow</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-rematch-secondary-text hover:text-rematch-accent transition-colors">YouTube</a></li>
              <li><a href="#" className="text-rematch-secondary-text hover:text-rematch-accent transition-colors">Instagram</a></li>
              <li><a href="#" className="text-rematch-secondary-text hover:text-rematch-accent transition-colors">TikTok</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-rematch-text">Contact</h4>
            <p className="text-sm text-rematch-secondary-text">
              Get in touch about commissions, partnerships, or inquiries.
            </p>
          </div>
        </div>

        <div className="border-t border-rematch-border pt-8">
          <p className="text-sm text-rematch-secondary-text text-center">
            © 2024 Rematch.Drive. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
