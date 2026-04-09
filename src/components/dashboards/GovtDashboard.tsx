import { useState } from 'react';
import { AlertTriangle, FileDown, Eye, Map, TrendingUp, Box, LayoutDashboard, LogOut } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { User, Project } from '../../types';
import { exportToCSV } from '../../lib/csv';
import { cn } from '../../lib/utils';
import { InfrastructureModel } from '../models/InfrastructureModel';

interface GovtDashboardProps {
  user: User;
  projects: Project[];
}

export function GovtDashboard({ user, projects, activeTab, setActiveTab, onLogout }: GovtDashboardProps & { activeTab: string; setActiveTab: (tab: string) => void; onLogout: () => void }) {
  const govtProjects = projects.filter(p => p.category === 'Infrastructure');

  const handleDownloadCSV = () => {
    exportToCSV(govtProjects, 'govt_infrastructure_report');
  };

  const delayedProjects = govtProjects.filter(p => {
    const isPastDue = new Date(p.endDate) < new Date() && p.status !== 'Completed';
    return p.status === 'Delayed' || isPastDue;
  });

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return (
          <div className="space-y-8">
            <header>
              <h1 className="text-3xl font-bold text-[#1A202C]">🏛️ Govt Authority</h1>
              <p className="text-lg font-medium text-[#1A202C]">Authority Dashboard</p>
              <p className="text-[#1A202C]/60">Welcome back, {user.name} — monitor all infrastructure projects</p>
            </header>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <Card className="flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-2 text-2xl">📁</div>
                <div className="text-2xl font-bold">{govtProjects.length}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">Total Projects</div>
              </Card>
              <Card className="flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-2 text-2xl">🏛️</div>
                <div className="text-2xl font-bold">{govtProjects.length}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">Govt Projects</div>
              </Card>
              <Card className="flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-2 text-2xl">🔨</div>
                <div className="text-2xl font-bold">{govtProjects.filter(p => p.status === 'In Progress').length}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">In Progress</div>
              </Card>
              <Card className="flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-2 text-2xl">✅</div>
                <div className="text-2xl font-bold">{govtProjects.filter(p => p.status === 'Completed').length}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">Completed</div>
              </Card>
            </div>

            <section>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-bold">Infrastructure Projects</h3>
                <Button variant="ghost" className="text-[#FF6B00] font-bold" onClick={() => setActiveTab('Gov Projects')}>
                  View All →
                </Button>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {govtProjects.map((project) => (
                  <Card key={project.id} className="p-6">
                    <div className="mb-4 flex items-start justify-between">
                      <div>
                        <h4 className="text-lg font-bold">{project.name}</h4>
                        <p className="text-sm text-[#1A202C]/60">{project.location}</p>
                      </div>
                      <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-bold text-blue-700">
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
      case 'Gov Projects':
        return (
          <div className="space-y-6">
            <header className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Government Projects</h2>
              <Button variant="outline" onClick={handleDownloadCSV} className="gap-2">
                <FileDown className="h-4 w-4" />
                Download CSV Report
              </Button>
            </header>
            <div className="grid gap-6">
              {govtProjects.map((project) => (
                <Card key={project.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold">{project.name}</h3>
                      <p className="text-sm text-[#1A202C]/60">{project.location}</p>
                    </div>
                    <Button variant="outline" size="sm">View Details</Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      case 'Reports':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Reports</h2>
              <p className="text-[#1A202C]/60">Generate and view infrastructure reports</p>
            </header>
            <Card className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-xl hover:bg-[#F4F7F9] transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <FileDown className="h-6 w-6 text-[#FF6B00]" />
                    <div>
                      <p className="font-bold">Monthly Progress Report</p>
                      <p className="text-xs text-[#1A202C]/40">Last generated: April 1, 2026</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">Download</Button>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-xl hover:bg-[#F4F7F9] transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <FileDown className="h-6 w-6 text-[#FF6B00]" />
                    <div>
                      <p className="font-bold">Budget Allocation Summary</p>
                      <p className="text-xs text-[#1A202C]/40">Last generated: March 15, 2026</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">Download</Button>
                </div>
              </div>
            </Card>
          </div>
        );
      case 'Isometric':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Isometric View</h2>
              <p className="text-[#1A202C]/60">Interactive Infrastructure Map</p>
            </header>
            <InfrastructureModel role="Govt Authority" />
          </div>
        );
      case 'Alerts':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Alerts</h2>
              <p className="text-[#1A202C]/60">Critical project delays and budget warnings</p>
            </header>
            <div className="space-y-4">
              {delayedProjects.map(p => (
                <Card key={p.id} className="p-4 border-l-4 border-red-500 bg-red-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-red-700">Critical Delay: {p.name}</p>
                      <p className="text-sm text-red-600">Expected completion was {p.endDate}. Current progress: {p.progress}%.</p>
                    </div>
                    <Button size="sm" variant="danger">Action Required</Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      case 'Profile':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Profile</h2>
              <p className="text-[#1A202C]/60">Manage your authority account</p>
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
