import { useState } from 'react';
import { DollarSign, Calendar, FileDown, CheckCircle2, Clock, Box, LayoutDashboard, LogOut, Image as ImageIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { User, Project } from '../../types';
import { exportToCSV } from '../../lib/csv';
import { cn } from '../../lib/utils';
import { InfrastructureModel } from '../models/InfrastructureModel';

interface ClientDashboardProps {
  user: User;
  projects: Project[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export function ClientDashboard({ user, projects, activeTab, setActiveTab, onLogout }: ClientDashboardProps) {
  const clientProjects = projects.filter(p => p.category === 'Residential');
  const clientProject = clientProjects[0] || {
    id: '7',
    name: '1BHK Modern Apartment',
    location: 'Green View Residency',
    description: 'Compact and modern 1BHK for young professionals.',
    status: 'In Progress',
    category: 'Residential',
    progress: 80,
    startDate: '2025-03-01',
    endDate: '2026-05-15',
    budget: 45000,
    spent: 36000,
  };

  const handleDownloadCSV = () => {
    exportToCSV(clientProjects, 'financial_report');
  };

  const [siteImages, setSiteImages] = useState(() => {
    const saved = localStorage.getItem('siteImages');
    return saved ? JSON.parse(saved) : [];
  });

  const handleAddImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const newImage = {
            url: event.target?.result as string,
            title: 'Site Update',
            date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
          };
          setSiteImages(prev => {
            const updated = [...prev, newImage];
            localStorage.setItem('siteImages', JSON.stringify(updated));
            return updated;
          });
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const handleDeleteImage = (index: number) => {
    setSiteImages(prev => {
      const updated = prev.filter((_, i) => i !== index);
      localStorage.setItem('siteImages', JSON.stringify(updated));
      return updated;
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return (
          <div className="space-y-8">
            <header>
              <h1 className="text-3xl font-bold text-[#1A202C]">👤 Client</h1>
              <p className="text-lg font-medium text-[#1A202C]">Client Dashboard</p>
              <p className="text-[#1A202C]/60">Welcome back, {user.name} — monitor your residential project progress</p>
            </header>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <Card className="flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-2 text-2xl">🏠</div>
                <div className="text-2xl font-bold">{clientProjects.length}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">My Houses</div>
              </Card>
              <Card className="flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-2 text-2xl">🔨</div>
                <div className="text-2xl font-bold">{clientProjects.filter(p => p.status === 'In Progress').length}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">In Progress</div>
              </Card>
            </div>

            <section>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-bold">Residential Projects</h3>
                <Button variant="ghost" className="text-[#FF6B00] font-bold" onClick={() => setActiveTab('My Project')}>
                  View All →
                </Button>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {clientProjects.map(project => (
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
                ))}
              </div>
            </section>
          </div>
        );
      case 'My Project':
        return (
          <div className="space-y-6">
            <header className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Residential Projects</h2>
              <Button variant="outline" onClick={handleDownloadCSV} className="gap-2">
                <FileDown className="h-4 w-4" />
                Financial Report
              </Button>
            </header>
            <div className="grid gap-6">
              {clientProjects.map(project => (
                <Card key={project.id} className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.name}</h3>
                  <p className="text-[#1A202C]/60 mb-6">{project.description}</p>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 bg-[#F4F7F9] rounded-xl">
                      <p className="text-sm text-[#1A202C]/40">Total Budget</p>
                      <p className="text-xl font-bold">₹{project.budget.toLocaleString()}</p>
                    </div>
                    <div className="p-4 bg-[#F4F7F9] rounded-xl">
                      <p className="text-sm text-[#1A202C]/40">Amount Paid</p>
                      <p className="text-xl font-bold text-[#FF6B00]">₹{project.spent.toLocaleString()}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      case 'Progress':
        return (
          <div className="space-y-6">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Site Progress</h2>
                <p className="text-[#1A202C]/60">Real-time site images and timeline</p>
              </div>
            </header>
            
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2 p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <ImageIcon className="h-5 w-5 text-[#FF6B00]" />
                  Real Site Images
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {siteImages.length === 0 && (
                    <div className="col-span-2 py-12 flex flex-col items-center justify-center border-2 border-dashed border-[#E2E8F0] rounded-xl bg-[#F4F7F9]">
                      <ImageIcon className="h-12 w-12 text-[#1A202C]/20 mb-4" />
                      <p className="text-[#1A202C]/40 font-bold">No site images uploaded yet</p>
                      <p className="text-xs text-[#1A202C]/30">Upload real-time photos of your site progress</p>
                    </div>
                  )}
                  {siteImages.map((img: any, i: number) => (
                    <div key={i} className="group relative overflow-hidden rounded-xl aspect-video bg-[#E2E8F0]">
                      <img 
                        src={img.url} 
                        alt={img.title} 
                        className="h-full w-full object-cover transition-transform group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4">
                        <div className="flex justify-end">
                          <button 
                            onClick={() => handleDeleteImage(i)}
                            className="h-8 w-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                          >
                            ×
                          </button>
                        </div>
                        <p className="text-white text-xs font-bold">{img.title} - {img.date}</p>
                      </div>
                    </div>
                  ))}
                  <button 
                    onClick={handleAddImage}
                    className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#E2E8F0] aspect-video hover:border-[#FF6B00] hover:bg-orange-50 transition-all group"
                  >
                    <div className="h-10 w-10 rounded-full bg-[#F4F7F9] flex items-center justify-center mb-2 group-hover:bg-orange-100">
                      <ImageIcon className="h-5 w-5 text-[#1A202C]/40 group-hover:text-[#FF6B00]" />
                    </div>
                    <span className="text-xs font-bold text-[#1A202C]/40 group-hover:text-[#FF6B00]">Add Site Image</span>
                  </button>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-bold mb-4">Timeline</h3>
                <div className="space-y-6">
                  {[
                    { stage: 'Foundation', date: 'Mar 2025', completed: true },
                    { stage: 'Structure', date: 'Aug 2025', completed: true },
                    { stage: 'Electrical', date: 'Jan 2026', completed: true },
                    { stage: 'Finishing', date: 'Jun 2026', completed: false },
                    { stage: 'Handover', date: 'Dec 2026', completed: false },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={cn(
                          "flex h-6 w-6 items-center justify-center rounded-full border-2",
                          item.completed ? "bg-[#FF6B00] border-[#FF6B00] text-white" : "border-[#E2E8F0] bg-white"
                        )}>
                          {item.completed ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4 text-[#E2E8F0]" />}
                        </div>
                        {i < 4 && <div className={cn("h-full w-0.5", item.completed ? "bg-[#FF6B00]" : "bg-[#E2E8F0]")} />}
                      </div>
                      <div className="pb-6">
                        <p className={cn("font-bold", !item.completed && "text-[#1A202C]/40")}>{item.stage}</p>
                        <p className="text-xs text-[#1A202C]/40">{item.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        );
      case 'Isometric':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">House Isometric View</h2>
              <p className="text-[#1A202C]/60">Explore your 1BHK, 2BHK, or 3BHK house model</p>
            </header>
            <InfrastructureModel role="Client" />
          </div>
        );
      case 'Alerts':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Alerts</h2>
              <p className="text-[#1A202C]/60">Project updates and payment reminders</p>
            </header>
            <Card className="p-4 border-l-4 border-[#FF6B00] bg-orange-50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-[#FF6B00]">Payment Reminder</p>
                  <p className="text-sm text-[#1A202C]/60">Next installment due on April 15, 2026.</p>
                </div>
                <Button size="sm">Pay Now</Button>
              </div>
            </Card>
          </div>
        );
      case 'Profile':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Profile</h2>
              <p className="text-[#1A202C]/60">Manage your client account</p>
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
    </div>
  );
}
