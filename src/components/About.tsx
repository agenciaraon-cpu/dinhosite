import { motion } from 'framer-motion';
import { ShieldCheck, Bus, PartyPopper, HeartHandshake } from 'lucide-react';

const features = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-dinho-orange" />,
    title: 'Segurança em 1º lugar',
    description: 'Monitores treinados, seguro viagem e pulseiras de identificação para todos os passageiros.'
  },
  {
    icon: <Bus className="w-8 h-8 text-dinho-orange" />,
    title: 'Transporte Premium',
    description: 'Ônibus semi-leito e leito de última geração, com ar condicionado, Wi-Fi e muito conforto.'
  },
  {
    icon: <PartyPopper className="w-8 h-8 text-dinho-orange" />,
    title: 'Festas Exclusivas',
    description: 'Acesso VIP nas melhores baladas e festas temáticas organizadas pela nossa equipe.'
  },
  {
    icon: <HeartHandshake className="w-8 h-8 text-dinho-orange" />,
    title: 'Atendimento Amigo',
    description: 'Nossa equipe está sempre pronta para ajudar. Afinal, fazemos viagens entre amigos!'
  }
];

export function About() {
  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1000&auto=format&fit=crop" 
                alt="Galera na viagem" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dinho-blue/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="font-bold text-2xl mb-2">Mais que uma agência,</p>
                <p className="font-body text-white/80">Criamos memórias que duram a vida inteira.</p>
              </div>
            </div>
            
            {/* Decorative shape */}
            <div className="absolute -z-10 top-10 -left-10 w-full h-full rounded-3xl border-4 border-dinho-orange/30 translate-x-4 translate-y-4" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-dinho-orange font-bold tracking-wider uppercase text-sm mb-2 block">
              Sobre a Dinho Tour
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-dinho-blue mb-6">
              Por que viajar com a gente?
            </h2>
            <p className="text-gray-600 font-body text-lg mb-10">
              Com anos de experiência no mercado de turismo jovem, a Dinho Tour nasceu da paixão por conectar pessoas através de viagens inesquecíveis. Nosso foco é garantir diversão, segurança e a melhor energia em cada destino.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="flex flex-col gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-dinho-orange/10 flex items-center justify-center mb-2">
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-xl text-dinho-blue">{feature.title}</h3>
                  <p className="text-gray-500 font-body text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
}
