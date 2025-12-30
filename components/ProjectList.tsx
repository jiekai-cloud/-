
import React, { useState } from 'react';
import { Search, Plus, FileSpreadsheet, Pencil, Globe, Tag, Clock, User } from 'lucide-react';
import { Project, ProjectStatus } from '../types';
import { exportProjectsToCSV } from '../utils/csvExport';

interface ProjectListProps {
  projects: Project[];
  onAddClick: () => void;
  onEditClick: (project: Project) => void;
}

const ProjectList: React.FC<ProjectListProps> = ({ projects, onAddClick, onEditClick }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.manager.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.NEGOTIATING: return 'bg-slate-100 text-slate-600 border-slate-200';
      case ProjectStatus.QUOTING: return 'bg-amber-50 text-amber-600 border-amber-200';
      case ProjectStatus.QUOTED: return 'bg-amber-100 text-amber-700 border-amber-300';
      case ProjectStatus.WAITING_SIGN: return 'bg-indigo-50 text-indigo-600 border-indigo-200';
      case ProjectStatus.SIGNED_WAITING_WORK: return 'bg-cyan-50 text-cyan-700 border-cyan-200';
      case ProjectStatus.CONSTRUCTING: return 'bg-blue-100 text-blue-700 border-blue-200';
      case ProjectStatus.COMPLETED: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case ProjectStatus.INSPECTION: return 'bg-purple-100 text-purple-700 border-purple-200';
      case ProjectStatus.CLOSED: return 'bg-slate-200 text-slate-800 border-slate-300';
      case ProjectStatus.CANCELLED: return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="p-8 space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">案件管理中心</h1>
          <p className="text-slate-500 text-sm">條列化管理所有工程專案資訊。</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => exportProjectsToCSV(projects)}
            className="bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 px-4 py-2 rounded-xl flex items-center gap-2 transition-all active:scale-95 shadow-sm"
          >
            <FileSpreadsheet size={18} className="text-emerald-600" />
            <span className="font-semibold text-sm text-slate-900">匯出報表</span>
          </button>
          <button 
            onClick={onAddClick}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-blue-100 active:scale-95"
          >
            <Plus size={20} />
            <span className="font-semibold text-sm">新增案件</span>
          </button>
        </div>
      </div>

      {/* 搜尋欄 */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="搜尋編號、名稱、業主、負責人..." 
            className="w-full pl-12 pr-4 py-3 bg-transparent border-none focus:ring-0 outline-none text-sm text-slate-900"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* 條列式表格 */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-wider">案件編號</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-wider">案件名稱 / 業主</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-wider">負責人</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-wider">來源 & 類別</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-wider">當前狀態</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-wider w-40">施工進度</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-wider text-right">預算 (TWD)</th>
                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-wider text-center">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProjects.length > 0 ? filteredProjects.map((project) => (
                <tr key={project.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-mono text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      {project.id}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900 text-sm group-hover:text-blue-600 transition-colors">
                        {project.name}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <Tag size={10} /> {project.client}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <div className="w-7 h-7 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                        <User size={14} />
                      </div>
                      <span className="font-medium">{project.manager}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-indigo-600">
                        <Globe size={10} /> {project.source}
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium">
                        {project.category}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-bold">
                        <span className="text-slate-400">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-600 transition-all duration-700" 
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <span className="text-sm font-bold text-slate-700">
                      ${project.budget.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => onEditClick(project)}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                      title="編輯案件"
                    >
                      <Pencil size={16} />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center gap-2">
                      <Search size={32} className="text-slate-200" />
                      <p>找不到相符的案件資料</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* 底部資訊 */}
      <div className="flex justify-between items-center text-xs text-slate-400 px-2">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><Clock size={12} /> 最後更新: {new Date().toLocaleTimeString()}</span>
          <span>共計 {filteredProjects.length} 筆案件</span>
        </div>
        <div className="flex gap-2">
          <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded font-bold">目前分頁: 1</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectList;
