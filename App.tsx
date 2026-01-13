
import React, { useState, useEffect } from 'react';
import { UserProfile, UserRole, VerificationStatus } from './types';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Verification from './components/Verification';
import { Breadcrumb, Home, Briefcase, Info } from 'lucide-react';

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
      avatar: 'https://picsum.photos/seed/bakery/200'
    };
    setUser(mockUser);
  }, []);

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  const renderPage = () => {
    if (!user && currentPage !== 'login' && currentPage !== 'register') {
      return (
        <div className="flex flex-col items-center justify-center h-[70vh] text-center p-8">
          <h2 className="text-3xl font-serif font-bold mb-4">Bem-vindo à Liga Panificadora Moz</h2>
          <p className="text-gray-600 mb-8 max-w-lg">A casa dos profissionais de panificação em Moçambique. Conecte-se, verifique-se e cresça.</p>
          <div className="flex gap-4">
            <button 
              onClick={() => setCurrentPage('register')}
              className="bg-amber-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg"
            >
              Criar Conta
            </button>
            <button 
              onClick={() => setCurrentPage('login')}
              className="bg-white border-2 border-amber-600 text-amber-600 px-8 py-3 rounded-xl font-bold"
            >
              Entrar
            </button>
          </div>
        </div>
      );
    }

    switch (currentPage) {
      case 'home':
        return <Dashboard user={user!} onNavigate={setCurrentPage} />;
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
        return <Dashboard user={user!} onNavigate={setCurrentPage} />;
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
