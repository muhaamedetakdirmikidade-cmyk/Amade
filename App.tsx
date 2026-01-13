
import React, { useState, useEffect } from 'react';
import { UserProfile, UserRole, VerificationStatus } from './types';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Verification from './components/Verification';
import { Breadcrumb, Home, Briefcase, Info, Users, Utensils } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [user, setUser] = useState<UserProfile | null>(null);

  // Mock auto-login for demo purposes
  useEffect(() => {
    const mockUser: UserProfile = {
      id: '1',
      name: 'Simão Panificador',
      email: 'simao@padaria.mz',
      role: UserRole.WORKER,
      verificationStatus: VerificationStatus.UNVERIFIED,
      province: 'Maputo Cidade',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f22?w=150&h=150&fit=crop'
    };
    setUser(mockUser);
  }, []);

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  const communityMembers = [
    { id: 1, img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop", name: "Maria" },
    { id: 2, img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop", name: "João" },
    { id: 3, img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&h=150&fit=crop", name: "Ana" },
    { id: 4, img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop", name: "Carlos" },
    { id: 5, img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop", name: "Bela" },
    { id: 6, img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop", name: "Mateus" },
  ];

  const bakeryProducts = [
    { id: 1, name: "Pão de Água", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop" },
    { id: 2, name: "Bolos Festivos", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop" },
    { id: 3, name: "Biscoitos", img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&h=300&fit=crop" },
    { id: 4, name: "Croissants", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300&h=300&fit=crop" },
    { id: 5, name: "Pastel de Nata", img: "https://images.unsplash.com/photo-1590487988256-9ed24133863e?w=300&h=300&fit=crop" },
    { id: 6, name: "Pão Caseiro", img: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=300&h=300&fit=crop" },
  ];

  const HeroGallery = () => (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          {/* Grayscale Portrait Gallery */}
          <div className="flex -space-x-5 mb-8 hover:space-x-1 transition-all duration-500">
            {communityMembers.map((member) => (
              <div 
                key={member.id} 
                className="relative group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-full border-4 border-white shadow-xl">
                  <img 
                    src={member.img} 
                    alt={member.name}
                    className="w-16 h-16 sm:w-24 sm:h-24 object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                  />
                  {/* Subtle overlay */}
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0">
                  {member.name}
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center max-w-3xl">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold mb-4 border border-amber-100 animate-pulse">
              NOVIDADE: PROGRAMA DE CERTIFICAÇÃO 2024
            </div>
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-gray-900 mb-4 leading-tight">
              Unindo Corações e <span className="text-amber-600">Tradições</span> na Panificação
            </h1>
            <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto">
              Trabalhadores e proprietários moçambicanos unidos para elevar o padrão da nossa indústria. 
              Garantimos qualidade, segurança e progresso para todos os membros da nossa liga.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const ProductShowcase = () => (
    <div className="bg-gray-50/50 py-10 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
              <Utensils size={20} />
            </div>
            <h2 className="text-lg font-bold text-gray-800 uppercase tracking-widest">A Nossa Arte</h2>
          </div>
          <p className="text-xs text-gray-400 font-medium hidden sm:block">EXCELÊNCIA EM CADA DETALHE</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {bakeryProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-3xl aspect-square mb-3 shadow-md border-2 border-white ring-1 ring-gray-100">
                <img 
                  src={product.img} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-3">
                  <span className="text-white text-[10px] font-bold uppercase tracking-widest">Ver Detalhes</span>
                </div>
              </div>
              <p className="text-center text-xs font-bold text-gray-700 group-hover:text-amber-600 transition-colors uppercase tracking-tight">
                {product.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPage = () => {
    if (!user && currentPage !== 'login' && currentPage !== 'register') {
      return (
        <>
          <HeroGallery />
          <ProductShowcase />
          <div className="flex flex-col items-center justify-center h-[40vh] text-center p-8">
            <h2 className="text-3xl font-serif font-bold mb-4">Bem-vindo à Liga</h2>
            <p className="text-gray-600 mb-8 max-w-lg">A casa dos profissionais de panificação em Moçambique. Conecte-se, verifique-se e cresça.</p>
            <div className="flex gap-4">
              <button 
                onClick={() => setCurrentPage('register')}
                className="bg-amber-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-amber-700 transition-colors"
              >
                Criar Conta
              </button>
              <button 
                onClick={() => setCurrentPage('login')}
                className="bg-white border-2 border-amber-600 text-amber-600 px-8 py-3 rounded-xl font-bold hover:bg-amber-50 transition-colors"
              >
                Entrar
              </button>
            </div>
          </div>
        </>
      );
    }

    switch (currentPage) {
      case 'home':
        return (
          <>
            <HeroGallery />
            <ProductShowcase />
            <Dashboard user={user!} onNavigate={setCurrentPage} />
          </>
        );
      case 'verification':
        return (
          <Verification 
            onStatusUpdate={(status) => setUser(u => u ? {...u, verificationStatus: status} : null)} 
            onNavigate={setCurrentPage}
          />
        );
      case 'jobs':
        return (
          <div className="max-w-4xl mx-auto py-12 px-4 text-center">
            <Briefcase size={64} className="mx-auto text-amber-600 mb-4 opacity-20" />
            <h2 className="text-2xl font-bold mb-2">Portal de Empregos</h2>
            <p className="text-gray-500">Módulo em desenvolvimento para conectar padarias e trabalhadores qualificados em todo Moçambique.</p>
          </div>
        );
      case 'legal':
        return (
          <div className="max-w-4xl mx-auto py-12 px-4 text-center">
            <Info size={64} className="mx-auto text-amber-600 mb-4 opacity-20" />
            <h2 className="text-2xl font-bold mb-2">Recursos Legais</h2>
            <p className="text-gray-500">Documentação oficial sobre o setor de panificação em Moçambique será listada aqui.</p>
          </div>
        );
      default:
        return (
          <>
            <HeroGallery />
            <ProductShowcase />
            <Dashboard user={user!} onNavigate={setCurrentPage} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Navbar 
        user={user} 
        onLogout={handleLogout} 
        onNavigate={setCurrentPage} 
        currentPage={currentPage}
      />
      
      <main className="pb-12">
        {/* Simple Breadcrumb for Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <nav className="flex text-gray-400 text-xs font-medium space-x-2 items-center">
            <Home size={12} />
            <span>Liga Panificadora Moz</span>
            {currentPage !== 'home' && (
              <>
                <span>/</span>
                <span className="text-amber-600 capitalize">{currentPage.replace('-', ' ')}</span>
              </>
            )}
          </nav>
        </div>
        
        {renderPage()}
      </main>

      <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center text-white font-bold mr-2">LP</div>
                <span className="text-lg font-serif font-bold">Liga Panificadora Moz</span>
              </div>
              <p className="text-gray-500 text-sm max-w-sm mb-6">
                Associação dedicada a fortalecer o setor de panificação em Moçambique, promovendo a união entre patrões e trabalhadores.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 hover:bg-amber-600 hover:text-white transition-colors cursor-pointer">f</div>
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 hover:bg-amber-600 hover:text-white transition-colors cursor-pointer">t</div>
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 hover:bg-amber-600 hover:text-white transition-colors cursor-pointer">in</div>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Links Úteis</h4>
              <ul className="text-gray-500 text-sm space-y-2">
                <li className="hover:text-amber-600 cursor-pointer">Quem Somos</li>
                <li className="hover:text-amber-600 cursor-pointer">Vagas</li>
                <li className="hover:text-amber-600 cursor-pointer">Eventos</li>
                <li className="hover:text-amber-600 cursor-pointer">Contactos</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Suporte</h4>
              <ul className="text-gray-500 text-sm space-y-2">
                <li className="hover:text-amber-600 cursor-pointer">Centro de Ajuda</li>
                <li className="hover:text-amber-600 cursor-pointer">Termos de Uso</li>
                <li className="hover:text-amber-600 cursor-pointer">Privacidade</li>
                <li className="hover:text-amber-600 cursor-pointer">Verificação</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center text-gray-400 text-xs">
            <p>&copy; 2024 Liga Panificadora Moz. Todos os direitos reservados.</p>
            <p className="mt-4 md:mt-0 flex items-center">
              Orgulhosamente Moçambicano <span className="ml-2">🇲🇿</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
