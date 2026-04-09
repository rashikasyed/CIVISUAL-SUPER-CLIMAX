export type Role = 'Engineer' | 'Govt Authority' | 'Client' | 'Student' | 'Worker';

export interface User {
  id: string;
  name: string;
  role: Role;
  email: string;
}

export interface Project {
  id: string;
  name: string;
  location: string;
  description: string;
  status: 'Planning' | 'In Progress' | 'Delayed' | 'Completed';
  category: 'Residential' | 'Infrastructure' | 'Educational';
  progress: number;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
}

export interface Material {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  lastUpdated: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
}
