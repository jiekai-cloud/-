
import React, { useState, useEffect } from 'react';
import { X, Briefcase, Calendar, DollarSign, User, Tag, UserPlus, Save, Activity, Globe } from 'lucide-react';
import { Project, ProjectCategory, ProjectStatus, ProjectSource } from '../types';

interface ProjectModalProps {
  onClose: () => void;
  onConfirm: (data: Partial<Project>) => void;
  initialData?: Project | null;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ onClose, onConfirm, initialData }) => {
  const categories: ProjectCategory[] = ['室內裝修', '建築營造', '水電機電', '景觀工程', '設計規劃', '其他'];
  const sources: ProjectSource[] = ['BNI', '台塑集團', '士林電機', '信義居家', '企業', '新建工程', '網路客', '住宅', 'JW'];
  const statuses = Object.values(ProjectStatus);
  const isEditMode = !!initialData;

  const [formData, setFormData] = useState({
    name: '',
    category: '室內裝修' as ProjectCategory,
    source: 'BNI' as ProjectSource,
    status: ProjectStatus.NEGOTIATING,
    client: '',
    referrer: '',
    manager: '',
    budget: '',
    progress: '0',
    startDate: new Date().toISOString().split('T')[0],
    endDate: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        category: initialData.category,
        source: initialData.source,
        status: initialData.status,
        client: initialData.client,
        referrer: initialData.referrer,
        manager: initialData.manager,
        budget: initialData.budget.toString(),
        progress: initialData.progress.toString(),
        startDate: initialData.startDate,
        endDate: initialData.endDate
      });
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.budget) return;
    
    onConfirm({
      ...formData,
      budget: Number(formData.budget),
      progress: Number(formData.progress),
      createdDate: initialData?.createdDate || new Date().toISOString().split('T')[0]
    });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className={`px-6 py-4 flex justify-between items-center ${isEditMode ? 'bg-amber-600' : 'bg-slate-900'}`}>
          <h2 className="text-white font-bold flex items-center gap-2 text-lg">
            {isEditMode ? <Save size={20} /> : <Briefcase size={20} className="text-blue-400" />}
            {isEditMode ? `編輯案件: ${initialData.id}` : '建立新工程專案'}
          </h2>
          <button onClick={onClose} className="text-white/60 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* 案件名稱 */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">案件名稱 <span className="text-rose-500">*</span></label>
            <input 
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-900"
              placeholder="例如：內湖辦公大樓裝修案"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>

          {/* 類別與來源 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">案件類別</label>
              <div className="relative">
                <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <select 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none appearance-none text-sm text-slate-900"
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value as ProjectCategory})}
                >
                  {categories.map(cat => <option key={cat} value={cat} className="text-slate-900">{cat}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">案件來源 <span className="text-rose-500">*</span></label>
              <div className="relative">
                <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <select 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none appearance-none text-sm font-medium text-slate-900"
                  value={formData.source}
                  onChange={e => setFormData({...formData, source: e.target.value as ProjectSource})}
                >
                  {sources.map(src => <option key={src} value={src} className="text-slate-900">{src}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* 進度狀態 */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">案件進度狀態</label>
            <div className="relative">
              <Activity size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none appearance-none text-sm font-bold text-slate-900"
                value={formData.status}
                onChange={e => setFormData({...formData, status: e.target.value as ProjectStatus})}
              >
                {statuses.map(status => <option key={status} value={status} className="text-slate-900">{status}</option>)}
              </select>
            </div>
          </div>

          {/* 業主與介紹詳情 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">業主單位 <span className="text-rose-500">*</span></label>
              <div className="relative">
                <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm text-slate-900"
                  placeholder="公司或負責人名稱"
                  value={formData.client}
                  onChange={e => setFormData({...formData, client: e.target.value})}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">介紹人/細節備註</label>
              <div className="relative">
                <UserPlus size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm text-slate-900"
                  placeholder="具體來源說明"
                  value={formData.referrer}
                  onChange={e => setFormData({...formData, referrer: e.target.value})}
                />
              </div>
            </div>
          </div>

          {/* 負責人與預算 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">案件負責人</label>
              <input 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm text-slate-900"
                placeholder="指派專案經理"
                value={formData.manager}
                onChange={e => setFormData({...formData, manager: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">專案預算 (TWD)</label>
              <div className="relative">
                <DollarSign size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="number"
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium text-slate-900"
                  placeholder="輸入金額"
                  value={formData.budget}
                  onChange={e => setFormData({...formData, budget: e.target.value})}
                />
              </div>
            </div>
          </div>

          {/* 日期與數字進度 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">施工進度 (%)</label>
              <input 
                type="number"
                min="0"
                max="100"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm text-slate-900"
                value={formData.progress}
                onChange={e => setFormData({...formData, progress: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">啟動日期</label>
              <input 
                type="date"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm text-slate-900"
                value={formData.startDate}
                onChange={e => setFormData({...formData, startDate: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 tracking-wider">完工日期</label>
              <input 
                type="date"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm text-slate-900"
                value={formData.endDate}
                onChange={e => setFormData({...formData, endDate: e.target.value})}
              />
            </div>
          </div>

          <div className="pt-6 flex gap-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-3 text-slate-600 font-bold hover:bg-slate-100 rounded-xl transition-colors"
            >
              取消
            </button>
            <button 
              type="submit"
              className={`flex-1 text-white font-bold py-3 rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 ${
                isEditMode ? 'bg-amber-600 hover:bg-amber-700 shadow-amber-100' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-100'
              }`}
            >
              {isEditMode ? <Save size={18} /> : null}
              {isEditMode ? '儲存案件修改' : '確認建立案件'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectModal;
