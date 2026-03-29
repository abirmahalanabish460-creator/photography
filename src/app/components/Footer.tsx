import { Link } from 'react-router';
import { Instagram, Facebook, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-light tracking-[0.3em] text-white mb-2">
              FRAMELIGHT
            </h3>
            <p className="text-sm text-white/50">
              © 2026 FrameLight Studio. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/" className="text-sm tracking-wider text-white/50 hover:text-white transition-colors uppercase">
              Home
            </Link>
            <Link to="/about" className="text-sm tracking-wider text-white/50 hover:text-white transition-colors uppercase">
              About
            </Link>
            <Link to="/portfolio" className="text-sm tracking-wider text-white/50 hover:text-white transition-colors uppercase">
              Portfolio
            </Link>
            <Link to="/services" className="text-sm tracking-wider text-white/50 hover:text-white transition-colors uppercase">
              Services
            </Link>
            <Link to="/contact" className="text-sm tracking-wider text-white/50 hover:text-white transition-colors uppercase">
              Contact
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs tracking-wider text-white/40">
              Crafted with passion in Kolkata, India
            </p>
            
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="mailto:info@framelight.com"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
