
import React from 'react';
import { Menu, X, User, Bell, LogOut, ShieldCheck } from 'lucide-react';
import { UserRole, VerificationStatus } from '../types';

interface NavbarProps {
  user: any;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: 'Início', id: 'home' },
    { name: 'Empregos', id: 'jobs' },
    { name: 'Legislação', id: 'legal' },
    { name: 'Membros', id: 'members' },
  ];

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div 
              className="flex-shrink-0 flex items-center cursor-pointer" 
              onClick={() => onNavigate('home')}
            >
              <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center text-white font-bold text-xl mr-2">
                LP
              </div>
              <span className="text-xl font-serif font-bold text-gray-900 hidden sm:block">
                Liga Panificadora <span className="text-amber-600">Moz</span>
              </span>
            </div>
            <div className="hidden md:ml-8 md:flex md:space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className={`${
                    currentPage === link.id
                      ? 'border-amber-500 text-gray-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:ml-6 md:flex md:items-center space-x-4">
            {user ? (
              <>
                <button className="p-2 text-gray-400 hover:text-amber-600 transition-colors relative">
                  <Bell size={20} />
                  <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                </button>
                <div className="flex items-center space-x-3 bg-gray-50 rounded-full pl-3 pr-1 py-1 border border-gray-100">
                  <div className="text-right mr-1">
                    <p className="text-xs font-semibold text-gray-900 truncate max-w-[100px]">{user.name}</p>
                    <p className="text-[10px] text-gray-500 capitalize">{user.role.toLowerCase()}</p>
                  </div>
                  <button 
                    onClick={() => onNavigate('profile')}
                    className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 overflow-hidden border border-amber-200"
                  >
                    {user.avatar ? <img src={user.avatar} alt="" /> : <User size={18} />}
                  </button>
                  <button 
                    onClick={onLogout}
                    className="p-2 text-gray-400 hover:text-red-600"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => onNavigate('login')}
                  className="text-gray-600 hover:text-gray-900 font-medium text-sm"
                >
                  Entrar
                </button>
                <button 
                  onClick={() => onNavigate('register')}
                  className="bg-amber-600 text-white px-5 py-2 rounded-full font-medium text-sm hover:bg-amber-700 transition-shadow shadow-md"
                >
                  Cadastrar-se
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setIsOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              >
                {link.name}
              </button>
            ))}
            {!user && (
              <div className="mt-4 border-t border-gray-100 pt-4 px-4 space-y-2">
                <button 
                  onClick={() => { onNavigate('login'); setIsOpen(false); }}
                  className="block w-full text-center py-2 text-gray-600 font-medium"
                >
                  Entrar
                </button>
                <button 
                  onClick={() => { onNavigate('register'); setIsOpen(false); }}
                  className="block w-full text-center py-2 bg-amber-600 text-white rounded-lg font-medium"
                >
                  Cadastrar-se
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
