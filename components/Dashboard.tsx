
import React from 'react';
import { UserRole, VerificationStatus, UserProfile } from '../types';
import { ShieldCheck, ShieldAlert, TrendingUp, Users, Briefcase, FileText, ChevronRight, MessageSquare } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  user: UserProfile;
  onNavigate: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const data = [
    { name: 'Jan', producao: 400 },
    { name: 'Fev', producao: 300 },
    { name: 'Mar', producao: 600 },
    { name: 'Abr', producao: 800 },
    { name: 'Mai', producao: 500 },
    { name: 'Jun', producao: 700 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Verification Banner */}
      {user.verificationStatus !== VerificationStatus.VERIFIED && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 flex flex-col sm:flex-row items-center justify-between">
          <div className="flex items-center mb-4 sm:mb-0">
            <div className="bg-amber-100 p-3 rounded-full mr-4 text-amber-600">
              <ShieldAlert size={24} />
            </div>
            <div>
              <h3 className="font-bold text-amber-900">Sua conta não está verificada</h3>
              <p className="text-amber-700 text-sm">Para acessar todos os benefícios da Liga, verifique sua identidade moçambicana.</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('verification')}
            className="bg-amber-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-amber-700 transition-colors shadow-sm"
          >
            Verificar Agora
          </button>
        </div>
      )}

      {/* User Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Users size={24} />
            </div>
            <span className="text-green-500 text-xs font-bold">+12%</span>
          </div>
          <p className="text-gray-500 text-sm font-medium">Membros Ativos</p>
          <h3 className="text-2xl font-bold text-gray-900">2,450</h3>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
              <Briefcase size={24} />
            </div>
            <span className="text-gray-400 text-xs font-bold">Total</span>
          </div>
          <p className="text-gray-500 text-sm font-medium">Vagas de Emprego</p>
          <h3 className="text-2xl font-bold text-gray-900">18</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
              <ShieldCheck size={24} />
            </div>
            <span className="text-green-600 text-xs font-bold">Verificado</span>
          </div>
          <p className="text-gray-500 text-sm font-medium">Seu Status</p>
          <h3 className="text-2xl font-bold text-gray-900">
            {user.verificationStatus === VerificationStatus.VERIFIED ? 'Membro Oficial' : 'Incompleto'}
          </h3>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
              <TrendingUp size={24} />
            </div>
            <span className="text-gray-400 text-xs font-bold">IPC</span>
          </div>
          <p className="text-gray-500 text-sm font-medium">Preço do Pão (Médio)</p>
          <h3 className="text-2xl font-bold text-gray-900">12,00 MT</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Area */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Crescimento do Setor (Moçambique)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{fill: '#fef3c7'}} 
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  />
                  <Bar dataKey="producao" fill="#d97706" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">Últimas Vagas de Emprego</h3>
              <button className="text-amber-600 text-sm font-bold flex items-center hover:underline">
                Ver tudo <ChevronRight size={16} />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { title: 'Padeiro Sénior', bakery: 'Padaria Aliança', loc: 'Maputo', sal: '15.000 MT' },
                { title: 'Ajudante de Cozinha', bakery: 'Pão do Dia', loc: 'Matola', sal: '8.500 MT' },
                { title: 'Gestor de Stock', bakery: 'Super Pan', loc: 'Beira', sal: '22.000 MT' },
              ].map((job, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-amber-600 font-bold border border-gray-100 mr-4">
                      {job.bakery[0]}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{job.title}</p>
                      <p className="text-xs text-gray-500">{job.bakery} • {job.loc}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-amber-600">{job.sal}</p>
                    <p className="text-[10px] text-gray-400">Há 2 horas</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-amber-600 to-orange-700 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <MessageSquare size={32} className="mb-4 text-amber-200" />
              <h3 className="text-xl font-bold mb-2">Consultor AI</h3>
              <p className="text-amber-100 text-sm mb-4">Tire suas dúvidas sobre regulamentos e melhores práticas de panificação instantaneamente.</p>
              <button 
                onClick={() => onNavigate('ai-consultant')}
                className="w-full bg-white text-amber-700 py-3 rounded-xl font-bold hover:bg-amber-50 transition-colors"
              >
                Falar com Consultor
              </button>
            </div>
            <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Documentos Úteis</h3>
            <div className="space-y-3">
              {[
                { name: 'Lei do Trabalho 2024', type: 'PDF' },
                { name: 'Normas de Higiene', type: 'DOCX' },
                { name: 'Tabela Salarial 2024', type: 'PDF' },
              ].map((doc, idx) => (
                <div key={idx} className="flex items-center p-3 border border-gray-100 rounded-xl hover:border-amber-200 transition-colors cursor-pointer group">
                  <div className="p-2 bg-gray-50 text-gray-400 rounded-lg mr-3 group-hover:bg-amber-50 group-hover:text-amber-600">
                    <FileText size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-700">{doc.name}</p>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">{doc.type}</p>
                  </div>
                  <button className="text-gray-300 hover:text-amber-600 transition-colors">
                    <ChevronRight size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
