
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { TrendingUp, AlertCircle, CheckCircle2, Clock, Briefcase } from 'lucide-react';
import { Project, ProjectStatus } from '../types';

interface DashboardProps {
  projects: Project[];
}

const Dashboard: React.FC<DashboardProps> = ({ projects }) => {
  const dataProgress = projects.slice(0, 5).map(p => ({
    name: p.name.length > 8 ? p.name.substring(0, 8) + '...' : p.name,
    進度: p.progress,
    預算使用: (p.spent / p.budget) * 100
  }));

  // 為 10 個狀態定義不同色階
  const COLORS = [
    '#94a3b8', // 洽談中
    '#fbbf24', // 報價中
    '#f59e0b', // 已報價
    '#6366f1', // 待簽約
    '#06b6d4', // 已簽約待施工
    '#3b82f6', // 施工中
    '#10b981', // 已完工
    '#a855f7', // 驗收中
    '#475569', // 結案
    '#ef4444'  // 撤案
  ];

  const statusCounts = Object.values(ProjectStatus).map(status => ({
    name: status,
    value: projects.filter(p => p.status === status).length
  })).filter(d => d.value > 0);

  const constructingCount = projects.filter(p => p.status === ProjectStatus.CONSTRUCTING).length;
  const completedCount = projects.filter(p => p.status === ProjectStatus.COMPLETED || p.status === ProjectStatus.CLOSED).length;
  const activeLeads = projects.filter(p => [ProjectStatus.NEGOTIATING, ProjectStatus.QUOTING, ProjectStatus.QUOTED].includes(p.status)).length;
  const totalBudget = projects.reduce((acc, p) => acc + p.budget, 0);

  const stats = [
    { label: '施工中案件', value: constructingCount.toString(), icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: '已完工/結案', value: completedCount.toString(), icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: '開發中案源', value: activeLeads.toString(), icon: Briefcase, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: '總管理預算', value: `$${(totalBudget / 1000000).toFixed(1)}M`, icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">總覽面板</h1>
        <p className="text-slate-500">追蹤從案源開發到工程完工的完整生命週期。</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 transition-transform hover:scale-[1.02]">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">重點專案狀態 (%)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataProgress}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }} />
                <Bar name="施工進度" dataKey="進度" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={24} />
                <Bar name="預算使用率" dataKey="預算使用" fill="#cbd5e1" radius={[4, 4, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">10 階段進度分佈</h3>
          <div className="h-72 flex justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusCounts}
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {statusCounts.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend 
                  layout="horizontal" 
                  verticalAlign="bottom" 
                  align="center"
                  wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
