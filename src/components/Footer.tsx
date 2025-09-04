import React from 'react';
import { Heart, MapPin, ExternalLink, Flower } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-silver-800 text-silver-100 py-8">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0 flex items-center">
            <div className="flex items-center">
              <Flower className="text-primary-500 mr-1" size={16} />
              <Heart className="text-primary-500 mr-1" size={20} />
              <Flower className="text-primary-500 mr-2" size={16} />
            </div>
            <span className="font-serif text-lg">Herica & Luis</span>
          </div>
          
          <div className="text-center mb-6 md:mb-0">
            <a 
              href="https://g.co/kgs/CoKKWFA" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center hover:text-primary-300 transition-colors"
            >
              <MapPin className="mr-2" size={18} />
              <span>ESPAÇO ZARIFI</span>
              <ExternalLink className="ml-1" size={14} />
            </a>
          </div>
          
          <div className="text-sm text-silver-300">
            <p>&copy; {new Date().getFullYear()} | Bodas de Prata</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;