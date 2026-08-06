import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Carolina Mendes',
    trip: 'Formatura Porto Seguro 2023',
    text: 'A melhor semana da minha vida! A equipe da Dinho Tour cuidou de tudo, as festas foram surreais e a energia dos monitores é contagiante. Recomendo de olhos fechados!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'
  },
  {
    name: 'Rafael Costa',
    trip: 'Beto Carrero Fim de Semana',
    text: 'Fui com a minha galera e não tivemos que nos preocupar com nada. Ônibus top, pousada maneira e o parque sensacional. Valeu cada centavo!',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop'
  },
  {
    name: 'Amanda e Julia',
    trip: 'Floripa Trip',
    text: 'Viagem super organizada. Fizemos amizades novas que vamos levar pra vida toda. Segurança impecável nas baladas e passeios incríveis.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop'
  }
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 bg-dinho-blue text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-dinho-blue-light/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-dinho-orange/10 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-dinho-orange font-bold tracking-wider uppercase text-sm mb-2 block">
            Quem viaja, aprova
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            O que a galera <span className="text-dinho-orange">diz</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/10" />
              
              <div className="flex text-dinho-orange mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              
              <p className="font-body text-gray-300 mb-8 italic leading-relaxed">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-dinho-orange"
                />
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-xs text-dinho-orange font-body">{testimonial.trip}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
