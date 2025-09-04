import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Gift, MapPin } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center">
        <div className="absolute inset-0 bg-[url('/casalconvite.jpg')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        
        <div className="container-custom relative z-10 text-white text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold mb-4 animate-slide-up">
            Herica & Luis
          </h1>
          <p className="text-xl md:text-2xl mb-8 animate-slide-up" style={{animationDelay: '0.2s'}}>
            25 Anos de Amor e União
          </p>
          <div className="animate-slide-up" style={{animationDelay: '0.4s'}}>
            <Link to="/presentear" className="btn btn-primary mx-2">
              Presentear os Noivos
            </Link>
            <Link to="/convite" className="btn bg-white text-primary-500 hover:bg-silver-100 mx-2 mt-4 sm:mt-0">
              Ver Convite
            </Link>
          </div>
        </div>
      </section>
      
      {/* Countdown & Info Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 border border-silver-200 rounded-lg shadow-sm">
              <Calendar className="mx-auto text-primary-500 mb-3" size={36} />
              <h3 className="text-xl font-serif mb-2">Data da Celebração</h3>
              <p className="text-silver-600">15 de Dezembro, 2025</p>
              <p className="text-silver-600">19:00 horas</p>
            </div>
            
            <div className="text-center p-6 border border-silver-200 rounded-lg shadow-sm">
              <MapPin className="mx-auto text-primary-500 mb-3" size={36} />
              <h3 className="text-xl font-serif mb-2">Local</h3>
              <p className="text-silver-600">Espaço Zarifi</p>
              <a 
                href="https://g.co/kgs/CoKKWFA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-500 hover:underline inline-flex items-center mt-1"
              >
                Ver no mapa
              </a>
            </div>
            
            <div className="text-center p-6 border border-silver-200 rounded-lg shadow-sm">
              <Gift className="mx-auto text-primary-500 mb-3" size={36} />
              <h3 className="text-xl font-serif mb-2">Lista de Presentes</h3>
              <p className="text-silver-600">Escolha entre diversas opções de valores</p>
              <Link to="/presentear" className="text-primary-500 hover:underline mt-1 inline-block">
                Ver lista
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* About Section */}
      <section className="py-16 bg-silver-100">
        <div className="container-custom">
          <h2 className="section-title mb-12">Nossa História de Amor</h2>
          
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
              <img 
                src="/casamento2.jpg" 
                alt="Herica e Luis" 
                className="rounded-lg shadow-md w-full h-auto object-cover"
              />
            </div>
            
            <div className="md:w-1/2">
              <h3 className="text-2xl font-serif mb-4">25 Anos de União</h3>
              <p className="mb-4 text-silver-700 leading-relaxed">
                Há 25 anos, Herica e Luis uniram suas vidas em matrimônio, iniciando uma jornada de amor, respeito e companheirismo. Agora, celebramos suas Bodas de Prata com uma cerimônia especial de renovação de votos.
              </p>
              <p className="mb-6 text-silver-700 leading-relaxed">
                Este momento simboliza não apenas o tempo que passou, mas também o amor que cresceu e se fortaleceu ao longo dos anos. Convidamos você a fazer parte desta celebração especial.
              </p>
              <Link to="/convite" className="btn btn-outline">
                Saiba Mais
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Photo Gallery Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="section-title mb-12">Momentos Especiais</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden rounded-lg shadow-lg">
              <img 
                src="/casalconvite.jpg" 
                alt="Herica e Luis - Convite" 
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-medium">Convite Especial</p>
                </div>
              </div>
            </div>
            
            <div className="group relative overflow-hidden rounded-lg shadow-lg">
              <img 
                src="/casal.jpg" 
                alt="Herica e Luis - Casal" 
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-medium">25 Anos Juntos</p>
                </div>
              </div>
            </div>
            
            <div className="group relative overflow-hidden rounded-lg shadow-lg">
              <img 
                src="/ananascida1.jpg" 
                alt="Herica e Luis - Momento Especial" 
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-medium">Amor Eterno</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* RSVP Section */}
      <section className="py-16 bg-primary-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-4">Confirme Sua Presença</h2>
          <p className="mb-8 max-w-2xl mx-auto">
            Sua presença é muito importante para nós neste momento tão especial. Confirme seu comparecimento até 01/12/2025.
          </p>
          <Link to="/convite" className="btn bg-white text-primary-500 hover:bg-silver-100">
            Confirmar Agora
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;