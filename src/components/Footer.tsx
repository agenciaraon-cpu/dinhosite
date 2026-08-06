import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contato" className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 lg:col-span-1">
            <div className="mb-6">
              <img src="/logodinho.png" alt="Dinho Tour Logo" className="h-20 w-auto" />
            </div>
            <p className="text-gray-400 font-body text-sm leading-relaxed mb-6">
              Sua agência especializada em viagens de formatura, excursões e momentos inesquecíveis. Vem viajar com a galera!
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-dinho-orange hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-dinho-orange hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-3 font-body text-gray-400">
              <li><a href="#" className="hover:text-dinho-orange transition-colors">Home</a></li>
              <li><a href="#destinos" className="hover:text-dinho-orange transition-colors">Destinos</a></li>
              <li><a href="#sobre" className="hover:text-dinho-orange transition-colors">Sobre a Agência</a></li>
              <li><a href="#depoimentos" className="hover:text-dinho-orange transition-colors">Depoimentos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Próximos Destinos</h4>
            <ul className="space-y-3 font-body text-gray-400">
              <li><a href="#" className="hover:text-dinho-orange transition-colors">Porto Seguro - BA</a></li>
              <li><a href="#" className="hover:text-dinho-orange transition-colors">Beto Carrero World</a></li>
              <li><a href="#" className="hover:text-dinho-orange transition-colors">Florianópolis - SC</a></li>
              <li><a href="#" className="hover:text-dinho-orange transition-colors">Caldas Novas - GO</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contato</h4>
            <ul className="space-y-4 font-body text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-dinho-orange shrink-0 mt-0.5" />
                <span>Av. Principal, 1000 - Centro<br/>São Paulo - SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-dinho-orange shrink-0" />
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-dinho-orange shrink-0" />
                <span>contato@dinhotour.com.br</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 text-center md:flex md:justify-between items-center text-gray-500 font-body text-sm">
          <p>© {new Date().getFullYear()} Dinho Tour. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">Feito para viagens inesquecíveis.</p>
        </div>
      </div>
    </footer>
  );
}
