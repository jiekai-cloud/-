
import React from 'react';
import { LayoutDashboard, FolderKanban, Users, BarChart3, Settings, HelpCircle, HardHat } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: any;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, user }) => {
  const menuItems = [
    { id: 'dashboard', label: '總覽面板', icon: LayoutDashboard },
    { id: 'projects', label: '專案管理', icon: FolderKanban },
    { id: 'team', label: '團隊成員', icon: Users },
    { id: 'analytics', label: '數據分析', icon: BarChart3 },
  ];

  const bottomItems = [
    { id: 'settings', label: '設定', icon: Settings },
    { id: 'help', label: '協助中心', icon: HelpCircle },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 text-white flex flex-col z-20">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg">
          <HardHat className="w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight">BuildTrack AI</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === item.id 
                ? 'bg-blue-600 text-white' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-slate-800">
        {bottomItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
        
        <div className="mt-6 px-4 py-3 bg-slate-800 rounded-xl flex items-center gap-3">
          <img 
            src={user.picture} 
            alt="Avatar" 
            className="w-8 h-8 rounded-full border border-slate-700 object-cover" 
          />
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">{user.name}</p>
            <p className="text-xs text-slate-500 truncate">{user.email}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
