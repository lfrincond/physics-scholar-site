import React from 'react';
import { ExternalLink, Github, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Copyright */}
          <div className="text-sm text-gray-600">
            © {currentYear} Felipe Rincón. All rights reserved.
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6">
            <a
              href="https://scholar.google.com/citations?user=NzaaqDUAAAAJ&hl=en&oi=sra"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#215CAF] transition-colors"
              aria-label="Google Scholar"
            >
              <ExternalLink size={18} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#215CAF] transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#215CAF] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>

          {/* Legal Links */}
          <div className="flex items-center space-x-4 text-sm">
            <a href="#" className="text-gray-600 hover:text-[#215CAF] transition-colors">
              Imprint
            </a>
            <span className="text-gray-400">·</span>
            <a href="#" className="text-gray-600 hover:text-[#215CAF] transition-colors">
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;