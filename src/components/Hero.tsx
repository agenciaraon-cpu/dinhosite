import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0">
        <div className="absolute inset-0 bg-dinho-blue/60 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1523496922380-91d5afba98a3?q=80&w=2000&auto=format&fit=crop"
        >
          <source src="https://player.vimeo.com/external/494254823.sd.mp4?s=d7e366ec4831bd062061486f0ed27b14da2e8210&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
        </video>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-dinho-orange/20 text-dinho-orange border border-dinho-orange/30 font-bold text-sm tracking-widest uppercase mb-6 backdrop-blur-sm">
            A melhor viagem da sua vida
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight drop-shadow-lg">
            Sua próxima aventura <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-dinho-orange to-yellow-300">
              começa aqui.
            </span>
          </h1>
          <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-body font-medium drop-shadow-md">
            Especialistas em excursões, viagens de formatura e momentos inesquecíveis. Viajar entre amigos nunca foi tão incrível.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#destinos"
              className="group flex items-center justify-center gap-2 px-8 py-4 bg-dinho-orange text-white rounded-full font-bold text-lg uppercase tracking-wide transition-all hover:bg-dinho-orange-dark shadow-xl hover:shadow-dinho-orange/30 hover:-translate-y-1 w-full sm:w-auto"
            >
              Ver Destinos
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contato"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/30 rounded-full font-bold text-lg uppercase tracking-wide transition-all hover:bg-white hover:text-dinho-blue shadow-xl w-full sm:w-auto"
            >
              Fale com um consultor
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating decorative elements */}
      <div className="absolute bottom-10 left-0 right-0 z-20 flex justify-center hidden md:flex">
        <motion.div 
          animate={{ y: [0, -10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center text-white/70"
        >
          <span className="text-xs uppercase tracking-widest mb-2 font-bold">Role para baixo</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/70 to-transparent" />
        </motion.div>
      </div>
    </div>
  );
}
