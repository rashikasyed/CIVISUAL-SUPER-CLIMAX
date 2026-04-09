import { useState, Dispatch, SetStateAction, FormEvent } from 'react';
import { Plus, FileDown, Package, Activity, MapPin, Box, LayoutDashboard, Users, Clock, Settings, LogOut } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { Project, Material, User } from '../../types';
import { exportToCSV } from '../../lib/csv';
import { cn } from '../../lib/utils';
import { InfrastructureModel } from '../models/InfrastructureModel';

interface EngineerDashboardProps {
  user: User;
  projects: Project[];
  setProjects: Dispatch<SetStateAction<Project[]>>;
}

export function EngineerDashboard({ user, projects, setProjects, activeTab, setActiveTab, onLogout }: EngineerDashboardProps & { activeTab: string; setActiveTab: (tab: string) => void; onLogout: () => void }) {
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    location: '',
    description: '',
    startDate: '',
    endDate: '',
    budget: 0,
    category: 'Educational' as 'Residential' | 'Infrastructure' | 'Educational',
  });

  const materials: Material[] = [
    { id: '1', name: 'Cement', quantity: 450, unit: 'Bags', lastUpdated: '2026-04-03' },
    { id: '2', name: 'Steel Rebar', quantity: 12.5, unit: 'Tons', lastUpdated: '2026-04-02' },
    { id: '3', name: 'Bricks', quantity: 15000, unit: 'Units', lastUpdated: '2026-04-03' },
  ];

  const workers = [
    { id: 'W1', name: 'John Doe', role: 'Mason', status: 'Clocked In', timeIn: '08:00 AM', totalHours: '6.5h' },
    { id: 'W2', name: 'Jane Smith', role: 'Electrician', status: 'Clocked In', timeIn: '09:15 AM', totalHours: '5.2h' },
    { id: 'W3', name: 'Mike Johnson', role: 'Plumber', status: 'Clocked Out', timeIn: '08:30 AM', totalHours: '8.0h' },
    { id: 'W4', name: 'Sarah Wilson', role: 'Carpenter', status: 'Clocked In', timeIn: '07:45 AM', totalHours: '6.8h' },
  ];

  const handleDownloadCSV = () => {
    exportToCSV(projects, 'projects_report');
  };

  const handleCreateProject = (e: FormEvent) => {
    e.preventDefault();
    const project: Project = {
      id: Math.random().toString(36).substr(2, 9),
      ...newProject,
      status: 'Planning',
      progress: 0,
      spent: 0,
    };
    setProjects([...projects, project]);
    setIsNewProjectModalOpen(false);
    setNewProject({
      name: '',
      location: '',
      description: '',
      startDate: '',
      endDate: '',
      budget: 0,
      category: 'Educational',
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return (
          <div className="space-y-8">
            <header>
              <h1 className="text-3xl font-bold text-[#1A202C]">⚙️ Engineer</h1>
              <p className="text-lg font-medium text-[#1A202C]">Engineer Dashboard</p>
              <p className="text-[#1A202C]/60">Welcome back, {user.name} — manage all construction projects</p>
            </header>

            <div className="flex gap-4">
              <Button onClick={() => setIsNewProjectModalOpen(true)} className="gap-2 bg-[#FF6B00] hover:bg-[#FF6B00]/90">
                <Plus className="h-4 w-4" />
                New Project
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <Card className="flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-2 text-2xl">📁</div>
                <div className="text-2xl font-bold">{projects.length}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">Total Projects</div>
              </Card>
              <Card className="flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-2 text-2xl">🔨</div>
                <div className="text-2xl font-bold">{projects.filter(p => p.status === 'In Progress').length}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">In Progress</div>
              </Card>
              <Card className="flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-2 text-2xl">🏛️</div>
                <div className="text-2xl font-bold">1</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">Government</div>
              </Card>
              <Card className="flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-2 text-2xl">🏗️</div>
                <div className="text-2xl font-bold">1</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">Private</div>
              </Card>
            </div>

            <section>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-bold">Recent Projects</h3>
                <Button variant="ghost" className="text-[#FF6B00] font-bold" onClick={() => setActiveTab('Projects')}>
                  View All →
                </Button>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {projects.length > 0 ? projects.slice(0, 2).map((project) => (
                  <Card key={project.id} className="p-6">
                    <div className="mb-4 flex items-start justify-between">
                      <div>
                        <h4 className="text-lg font-bold">{project.name}</h4>
                        <p className="text-sm text-[#1A202C]/60">{project.location}</p>
                      </div>
                      <span className="rounded-full bg-orange-100 px-2 py-1 text-xs font-bold text-[#FF6B00]">
                        {project.status}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#E2E8F0]">
                        <div className="h-full rounded-full bg-[#FF6B00]" style={{ width: `${project.progress}%` }} />
                      </div>
                    </div>
                  </Card>
                )) : (
                  <div className="col-span-2 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#E2E8F0] p-12 text-center">
                    <div className="mb-4 text-4xl text-[#E2E8F0]">📁</div>
                    <p className="font-bold text-[#1A202C]/40">No projects yet. Create your first project.</p>
                  </div>
                )}
              </div>
            </section>
          </div>
        );
      case 'Projects':
        return (
          <div className="space-y-6">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Projects</h2>
                <p className="text-[#1A202C]/60">Search projects...</p>
              </div>
              <Button variant="outline" onClick={handleDownloadCSV} className="gap-2">
                <FileDown className="h-4 w-4" />
                Download CSV
              </Button>
            </header>
            <div className="flex gap-2 mb-4">
              <Button variant="primary" size="sm">All</Button>
              <Button variant="outline" size="sm">Government</Button>
              <Button variant="outline" size="sm">Private</Button>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <Card key={project.id} className="p-6">
                  <h3 className="text-lg font-bold">{project.name}</h3>
                  <p className="text-sm text-[#1A202C]/60 mb-4">{project.location}</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#E2E8F0]">
                      <div className="h-full rounded-full bg-[#FF6B00]" style={{ width: `${project.progress}%` }} />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      case 'Materials':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">🧱 Engineer · Materials & Updates</h2>
              <p className="text-[#1A202C]/60">Track materials and post construction stage updates</p>
            </header>
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">Select Project</h3>
              <select className="w-full rounded-lg border border-[#E2E8F0] p-3 mb-6">
                <option>Choose a project...</option>
                {projects.map(p => <option key={p.id}>{p.name}</option>)}
              </select>
              <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-[#E2E8F0] rounded-xl">
                <div className="text-4xl mb-4">📁</div>
                <p className="text-[#1A202C]/40 font-bold">Select a project to view materials and updates.</p>
              </div>
            </Card>
          </div>
        );
      case 'Isometric':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Isometric View</h2>
              <p className="text-[#1A202C]/60">Interactive Building Structure</p>
            </header>
            <InfrastructureModel role="Engineer" />
          </div>
        );
      case 'Alerts':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Alerts</h2>
              <p className="text-[#1A202C]/60">Critical notifications and delay warnings</p>
            </header>
            <div className="space-y-4">
              {projects.filter(p => p.status === 'Delayed').map(p => (
                <Card key={p.id} className="p-4 border-l-4 border-red-500 bg-red-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-red-700">Delay Alert: {p.name}</p>
                      <p className="text-sm text-red-600">Project is {p.progress}% complete. Expected end date was {p.endDate}.</p>
                    </div>
                    <Button size="sm" variant="outline" className="text-red-700 border-red-200">View Project</Button>
                  </div>
                </Card>
              ))}
              <Card className="p-4 border-l-4 border-orange-500 bg-orange-50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-orange-700">Material Low: Cement</p>
                    <p className="text-sm text-orange-600">Only 450 bags remaining at C++ Cafe site.</p>
                  </div>
                  <Button size="sm" variant="outline" className="text-orange-700 border-orange-200">Order More</Button>
                </div>
              </Card>
            </div>
          </div>
        );
      case 'Profile':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Profile</h2>
              <p className="text-[#1A202C]/60">Manage your account and preferences</p>
            </header>
            <Card className="p-8">
              <div className="flex flex-col items-center text-center mb-8">
                <div className="h-24 w-24 rounded-full bg-[#E2E8F0] border-4 border-[#FF6B00] mb-4 flex items-center justify-center text-3xl">
                  {user.name.charAt(0)}
                </div>
                <h3 className="text-2xl font-bold">{user.name}</h3>
                <p className="text-[#1A202C]/60">{user.role}</p>
                <p className="text-sm text-[#1A202C]/40">{user.email}</p>
              </div>
              <div className="space-y-4">
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Settings className="h-4 w-4" />
                  Account Settings
                </Button>
                <Button variant="outline" className="w-full justify-start gap-3 text-red-600 hover:bg-red-50" onClick={onLogout}>
                  <LogOut className="h-4 w-4" />
                  Log Out
                </Button>
              </div>
            </Card>
          </div>
        );
      default:
        return <div>Tab not found</div>;
    }
  };

  return (
    <div className="pb-8">
      {renderContent()}

      <Modal 
        isOpen={isNewProjectModalOpen} 
        onClose={() => setIsNewProjectModalOpen(false)} 
        title="Create New Project"
      >
        <form className="space-y-4" onSubmit={handleCreateProject}>
          <div>
            <label className="block text-sm font-medium mb-1">Project Name</label>
            <input 
              type="text" 
              required
              className="w-full rounded-lg border border-[#E2E8F0] p-2" 
              placeholder="Enter project name" 
              value={newProject.name}
              onChange={(e) => setNewProject({...newProject, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <input 
              type="text" 
              required
              className="w-full rounded-lg border border-[#E2E8F0] p-2" 
              placeholder="Enter location" 
              value={newProject.location}
              onChange={(e) => setNewProject({...newProject, location: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea 
              required
              className="w-full rounded-lg border border-[#E2E8F0] p-2 min-h-[100px]" 
              placeholder="Enter project description" 
              value={newProject.description}
              onChange={(e) => setNewProject({...newProject, description: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Project Category</label>
            <select 
              required
              className="w-full rounded-lg border border-[#E2E8F0] p-2"
              value={newProject.category}
              onChange={(e) => setNewProject({...newProject, category: e.target.value as any})}
            >
              <option value="Residential">Residential (House)</option>
              <option value="Infrastructure">Infrastructure (Dam, Road, Hospital)</option>
              <option value="Educational">Educational (Canteen, Seminar Hall)</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Budget (₹)</label>
              <input 
                type="number" 
                required
                className="w-full rounded-lg border border-[#E2E8F0] p-2" 
                placeholder="0.00" 
                value={newProject.budget || ''}
                onChange={(e) => setNewProject({...newProject, budget: Number(e.target.value)})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Start Date</label>
              <input 
                type="date" 
                required
                className="w-full rounded-lg border border-[#E2E8F0] p-2" 
                value={newProject.startDate}
                onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Expected Completion Date</label>
            <input 
              type="date" 
              required
              className="w-full rounded-lg border border-[#E2E8F0] p-2" 
              value={newProject.endDate}
              onChange={(e) => setNewProject({...newProject, endDate: e.target.value})}
            />
          </div>
          <Button type="submit" className="w-full mt-4">Create Project</Button>
        </form>
      </Modal>
    </div>
  );
}
