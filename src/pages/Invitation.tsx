import React from 'react';
import RsvpForm from '../components/RsvpForm';
import { LOREM_IPSUM } from '../utils/constants';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';

const Invitation: React.FC = () => {
  return (
    <div className="pt-24 pb-16">
      <div className="container-custom">
        <h1 className="section-title mb-3">Convite</h1>
        <p className="text-center text-silver-600 mb-8 max-w-3xl mx-auto">
          Herica e Luis têm o prazer de convidá-lo para celebrar a renovação de seus votos matrimoniais.
        </p>
        
        {/* Invitation Card */}
        <div className="max-w-4xl mx-auto mb-16 overflow-hidden rounded-lg shadow-md border border-silver-200">
          <div className="relative h-64 bg-[url('/casal2.jpg')] bg-cover bg-center">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <div className="text-white p-6">
                <h2 className="text-3xl font-serif">Bodas de Prata</h2>
                <p className="text-silver-200">Cerimônia de Renovação de Votos</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-serif mb-2">Herica & Luis</h3>
              <p className="text-silver-600">Convidam você para celebrar 25 anos de casamento</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start">
                <Calendar className="text-primary-500 mr-3 mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-medium mb-1">Data</h4>
                  <p className="text-silver-600">15 de Dezembro, 2025</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Clock className="text-primary-500 mr-3 mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-medium mb-1">Horário</h4>
                  <p className="text-silver-600">19:00 - Cerimônia</p>
                  <p className="text-silver-600">20:30 - Recepção</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <MapPin className="text-primary-500 mr-3 mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-medium mb-1">Local</h4>
                  <p className="text-silver-600">Espaço Zarifi</p>
                  <a 
                    href="https://g.co/kgs/CoKKWFA" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary-500 hover:underline text-sm"
                  >
                    Ver no mapa
                  </a>
                </div>
              </div>
              
              <div className="flex items-start">
                <Users className="text-primary-500 mr-3 mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-medium mb-1">Traje</h4>
                  <p className="text-silver-600">Esporte Fino</p>
                </div>
              </div>
            </div>
            
            <p className="text-center text-silver-700 italic mb-4">
              "Assim, eles já não são dois, mas sim uma só carne. Portanto, o que Deus uniu, ninguém separe."
            </p>
            <p className="text-center text-silver-500 text-sm">- Matheus 19:6</p>
          </div>
        </div>
        
        {/* Couple Photos Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="section-subtitle text-center mb-8">Nossos Momentos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative overflow-hidden rounded-lg shadow-lg">
              <img 
                src="/casalconvite.jpg" 
                alt="Herica e Luis - Convite" 
                className="w-full h-80 object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <h3 className="text-white font-serif text-xl mb-1">Convite Especial</h3>
                <p className="text-silver-200 text-sm">Celebrando 25 anos de amor</p>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-lg shadow-lg">
              <img 
                src="/casal.jpg" 
                alt="Herica e Luis - Casal" 
                className="w-full h-80 object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <h3 className="text-white font-serif text-xl mb-1">Amor Verdadeiro</h3>
                <p className="text-silver-200 text-sm">Uma jornada de companheirismo</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Details Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="section-subtitle mb-4">Sobre a Cerimônia</h2>
            <p className="text-silver-700 leading-relaxed mb-4">
              {LOREM_IPSUM.substring(0, 300)}
            </p>
            <p className="text-silver-700 leading-relaxed">
              {LOREM_IPSUM.substring(300, 600)}
            </p>
          </div>
          
          <div>
            <h2 className="section-subtitle mb-4">Informações Adicionais</h2>
            <p className="text-silver-700 leading-relaxed mb-4">
              {LOREM_IPSUM.substring(600, 900)}
            </p>
            <p className="text-silver-700 leading-relaxed">
              {LOREM_IPSUM.substring(900, 1200)}
            </p>
          </div>
        </div>
        
        {/* RSVP Section */}
        <div className="max-w-2xl mx-auto">
          <h2 className="section-subtitle text-center mb-6">Confirme Sua Presença</h2>
          <p className="text-center text-silver-600 mb-8">
            Por favor, confirme sua presença até 01/12/2025 para que possamos organizar tudo da melhor forma.
          </p>
          
          <RsvpForm />
        </div>
      </div>
    </div>
  );
};

export default Invitation;