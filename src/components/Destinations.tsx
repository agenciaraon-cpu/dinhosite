import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, ArrowRight } from 'lucide-react';

const destinations = [
  {
    id: 1,
    title: 'Porto Seguro - BA',
    type: 'Viagem de Formatura',
    date: 'Outubro 2024',
    image: 'https://images.unsplash.com/photo-1596766782255-081e7498c8cb?q=80&w=800&auto=format&fit=crop',
    spots: 'Últimas vagas',
    price: 'A partir de 10x R$ 249,90'
  },
  {
    id: 2,
    title: 'Beto Carrero World',
    type: 'Excursão Fim de Semana',
    date: 'Novembro 2024',
    image: 'https://images.unsplash.com/photo-1579730598835-263a23277ba1?q=80&w=800&auto=format&fit=crop',
    spots: 'Vagas abertas',
    price: 'A partir de 10x R$ 89,90'
  },
  {
    id: 3,
    title: 'Florianópolis - SC',
    type: 'Trip Universitária',
    date: 'Janeiro 2025',
    image: 'https://images.unsplash.com/photo-1582236371754-5bebc0094e96?q=80&w=800&auto=format&fit=crop',
    spots: 'Lançamento',
    price: 'A partir de 10x R$ 199,90'
  }
];

export function Destinations() {
  return (
    <section id="destinos" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-dinho-orange font-bold tracking-wider uppercase text-sm mb-2 block">
            Descubra o Brasil
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-dinho-blue mb-4">
            Próximos <span className="text-dinho-orange">Destinos</span>
          </h2>
          <p className="text-gray-600 font-body text-lg max-w-2xl mx-auto">
            Pacotes completos com transporte, hospedagem, festas exclusivas e muita diversão garantida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl shadow-gray-200/50 group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-dinho-blue/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={dest.image} 
                  alt={dest.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-dinho-orange text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full shadow-lg">
                    {dest.type}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-dinho-blue mb-2">{dest.title}</h3>
                
                <div className="flex flex-col gap-2 mb-6">
                  <div className="flex items-center text-gray-600 font-body text-sm">
                    <Calendar className="w-4 h-4 mr-2 text-dinho-orange" />
                    {dest.date}
                  </div>
                  <div className="flex items-center text-gray-600 font-body text-sm">
                    <Users className="w-4 h-4 mr-2 text-dinho-orange" />
                    {dest.spots}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <span className="block text-xs text-gray-500 font-body">Valor por pessoa</span>
                    <span className="text-lg font-black text-dinho-blue">{dest.price}</span>
                  </div>
                  <button className="bg-dinho-blue/10 hover:bg-dinho-orange text-dinho-blue hover:text-white p-3 rounded-full transition-colors group-hover:rotate-45">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <a href="#contato" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-dinho-blue text-dinho-blue rounded-full font-bold uppercase tracking-wide hover:bg-dinho-blue hover:text-white transition-colors">
            Ver todos os pacotes
          </a>
        </div>
      </div>
    </section>
  );
}
