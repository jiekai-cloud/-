
import { Project, ProjectStatus } from './types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'BNI-2023-001',
    name: '台北智慧大樓新建工程',
    category: '建築營造',
    source: 'BNI',
    client: '信義開發股份有限公司',
    referrer: '分會李會長',
    manager: '陳志明',
    startDate: '2023-01-15',
    endDate: '2024-12-30',
    createdDate: '2023-01-01',
    budget: 50000000,
    spent: 28500000,
    progress: 65,
    status: ProjectStatus.CONSTRUCTING,
    tasks: []
  },
  {
    id: 'FPC-2023-002',
    name: '桃園航空城物流園區',
    category: '水電機電',
    source: '台塑集團',
    client: '遠通物流',
    referrer: '採購部張經理',
    manager: '林靜宜',
    startDate: '2023-06-01',
    endDate: '2025-03-15',
    createdDate: '2023-05-20',
    budget: 120000000,
    spent: 30000000,
    progress: 25,
    status: ProjectStatus.QUOTED,
    tasks: []
  },
  {
    id: 'OC-2024-001',
    name: '新竹科學園區廠房改建',
    category: '室內裝修',
    source: '網路客',
    client: '台積電供應鏈',
    referrer: '官網表單',
    manager: '郭俊宏',
    startDate: '2024-01-10',
    endDate: '2024-06-30',
    createdDate: '2024-01-05',
    budget: 8000000,
    spent: 8500000,
    progress: 40,
    status: ProjectStatus.INSPECTION,
    tasks: []
  },
  {
    id: 'AB-2024-002',
    name: '內湖住宅裝修案',
    category: '室內裝修',
    source: '住宅',
    client: '張先生',
    referrer: '舊客戶介紹',
    manager: '王大明',
    startDate: '2024-02-15',
    endDate: '2024-08-30',
    createdDate: '2024-02-01',
    budget: 3500000,
    spent: 1200000,
    progress: 15,
    status: ProjectStatus.CONSTRUCTING,
    tasks: []
  }
];
