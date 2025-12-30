
export enum ProjectStatus {
  NEGOTIATING = '洽談中',
  QUOTING = '報價中',
  QUOTED = '已報價',
  WAITING_SIGN = '待簽約',
  SIGNED_WAITING_WORK = '已簽約待施工',
  CONSTRUCTING = '施工中',
  COMPLETED = '已完工',
  INSPECTION = '驗收中',
  CLOSED = '結案',
  CANCELLED = '撤案'
}

export type ProjectCategory = '室內裝修' | '建築營造' | '水電機電' | '景觀工程' | '設計規劃' | '其他';

export type ProjectSource = 
  | 'BNI' 
  | '台塑集團' 
  | '士林電機' 
  | '信義居家' 
  | '企業' 
  | '新建工程' 
  | '網路客' 
  | '住宅' 
  | 'JW';

export interface Task {
  id: string;
  title: string;
  assignee: string;
  status: 'Todo' | 'Doing' | 'Done';
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
}

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  source: ProjectSource; 
  client: string;
  referrer: string; 
  manager: string;
  startDate: string;
  endDate: string;
  createdDate: string;
  budget: number;
  spent: number;
  progress: number;
  status: ProjectStatus;
  tasks: Task[];
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
