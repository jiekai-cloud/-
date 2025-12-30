
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ProjectList from './components/ProjectList';
import AIAssistant from './components/AIAssistant';
import ProjectModal from './components/ProjectModal';
import Login from './components/Login';
import { Bell, Search, Settings as SettingsIcon, CloudSync, LogOut } from 'lucide-react';
import { MOCK_PROJECTS } from './constants';
import { Project, ProjectStatus, ProjectSource } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // 檢查 localStorage 是否已有登入資訊
  useEffect(() => {
    const savedUser = localStorage.getItem('bt_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLoginSuccess = (userData: any) => {
    setUser(userData);
    localStorage.setItem('bt_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('bt_user');
    setActiveTab('dashboard');
  };

  const getSourceAbbr = (source: ProjectSource): string => {
    const mapping: Record<ProjectSource, string> = {
      'BNI': 'BNI',
      '台塑集團': 'FPC',
      '士林電機': 'SE',
      '信義居家': 'SI',
      '企業': 'CORP',
      '新建工程': 'NC',
      '網路客': 'OC',
      '住宅': 'AB',
      'JW': 'JW'
    };
    return mapping[source] || 'PRJ';
  };

  const handleSaveProject = (projectData: Partial<Project>) => {
    if (editingProject) {
      const updatedProjects = projects.map(p => 
        p.id === editingProject.id 
          ? { ...p, ...projectData } as Project
          : p
      );
      setProjects(updatedProjects);
    } else {
      const now = new Date();
      const currentYear = now.getFullYear();
      const source = projectData.source || 'BNI' as ProjectSource;
      const abbr = getSourceAbbr(source);
      const existingInSameYear = projects.filter(p => p.id.startsWith(`${abbr}-${currentYear}`));
      const seq = String(existingInSameYear.length + 1).padStart(3, '0');
      
      const newProject: Project = {
        id: `${abbr}-${currentYear}-${seq}`,
        name: projectData.name || '未命名專案',
        category: projectData.category || '其他',
        source: source,
        client: projectData.client || '未知業主',
        referrer: projectData.referrer || '無',
        manager: projectData.manager || user?.name || '未指派',
        startDate: projectData.startDate || now.toISOString().split('T')[0],
        endDate: projectData.endDate || '',
        createdDate: now.toISOString().split('T')[0],
        budget: Number(projectData.budget) || 0,
        spent: 0,
        progress: Number(projectData.progress) || 0,
        status: (projectData.status as ProjectStatus) || ProjectStatus.NEGOTIATING,
        tasks: []
      };
      setProjects([newProject, ...projects]);
    }
    setIsModalOpen(false);
    setEditingProject(null);
  };

  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} />
      
      <main className="flex-1 ml-64 min-h-screen bg-slate-50 relative">
        <header className="sticky top-0 z-10 bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between backdrop-blur-md bg-white/80">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="搜尋編號、名稱、來源或業主..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full"></span>
            </button>
            <button onClick={() => setActiveTab('settings')} className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <SettingsIcon size={20} />
            </button>
            <button onClick={handleLogout} className="p-2 text-rose-500 hover:bg-rose-50 rounded-full transition-colors" title="登出系統">
              <LogOut size={20} />
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-600">{user.name}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">工程負責人</p>
              </div>
              <img src={user.picture} alt="Avatar" className="w-10 h-10 rounded-xl border border-slate-200 object-cover" />
            </div>
          </div>
        </header>

        <div className="max-w-[1600px] mx-auto">
          {activeTab === 'dashboard' && <Dashboard projects={projects} />}
          {activeTab === 'projects' && (
            <ProjectList 
              projects={projects} 
              onAddClick={() => { setEditingProject(null); setIsModalOpen(true); }}
              onEditClick={(p) => { setEditingProject(p); setIsModalOpen(true); }} 
            />
          )}
          {activeTab === 'settings' && (
            <div className="p-8 space-y-8 animate-in fade-in duration-500">
              <header>
                <h1 className="text-2xl font-bold text-slate-900">系統設定</h1>
                <p className="text-slate-500">管理整合服務與帳戶設定。</p>
              </header>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><CloudSync size={24} /></div>
                    <div>
                      <h3 className="font-bold text-slate-900">Google Sheets 整合</h3>
                      <p className="text-xs text-slate-500">自動將專案數據同步至雲端試算表</p>
                    </div>
                  </div>
                  <button className="w-full py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors">更新 API 連結</button>
                </div>
              </div>
            </div>
          )}
        </div>

        <AIAssistant projects={projects} />
        
        {isModalOpen && (
          <ProjectModal 
            initialData={editingProject}
            onClose={() => { setIsModalOpen(false); setEditingProject(null); }} 
            onConfirm={handleSaveProject} 
          />
        )}
      </main>
    </div>
  );
};

export default App;
