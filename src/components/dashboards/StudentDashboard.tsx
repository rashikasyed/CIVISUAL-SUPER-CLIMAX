import { useState } from 'react';
import { BookOpen, Calculator, Box, FileText, LogOut } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { User } from '../../types';
import { ConstructionVisualizer } from '../learning/ConstructionVisualizer';
import { Calculators } from '../learning/Calculators';
import { BudgetCalculator } from '../learning/BudgetCalculator';
import { InfrastructureModel } from '../models/InfrastructureModel';
import { ProjectRecords } from '../learning/ProjectRecords';

interface StudentDashboardProps {
  user: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export function StudentDashboard({ user, activeTab, setActiveTab, onLogout }: StudentDashboardProps) {
  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return (
          <div className="space-y-8">
            <header>
              <h1 className="text-3xl font-bold text-[#1A202C]">🎓 Student</h1>
              <p className="text-lg font-medium text-[#1A202C]">Learning Hub</p>
              <p className="text-[#1A202C]/60">Welcome back — explore construction techniques and models</p>
            </header>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              <Card className="flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:border-[#FF6B00] transition-all" onClick={() => setActiveTab('Learn')}>
                <div className="mb-2 text-2xl">📚</div>
                <div className="text-lg font-bold">Stages</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">Visualizer</div>
              </Card>
              <Card className="flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:border-[#FF6B00] transition-all" onClick={() => setActiveTab('Budget')}>
                <div className="mb-2 text-2xl">💰</div>
                <div className="text-lg font-bold">Budget</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">Estimator</div>
              </Card>
              <Card className="flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:border-[#FF6B00] transition-all" onClick={() => setActiveTab('Calculators')}>
                <div className="mb-2 text-2xl">🧮</div>
                <div className="text-lg font-bold">Calculators</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">Engineering</div>
              </Card>
              <Card className="flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:border-[#FF6B00] transition-all" onClick={() => setActiveTab('Models')}>
                <div className="mb-2 text-2xl">🏗️</div>
                <div className="text-lg font-bold">Models</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">3D Infrastructure</div>
              </Card>
            </div>

            <section>
              <h3 className="text-xl font-bold mb-4">Recommended for You</h3>
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="p-6">
                  <h4 className="font-bold mb-2">Bridge Engineering 101</h4>
                  <p className="text-sm text-[#1A202C]/60 mb-4">Learn about different bridge types and their structural components.</p>
                  <Button size="sm" variant="outline">Start Learning</Button>
                </Card>
                <Card className="p-6">
                  <h4 className="font-bold mb-2">Budget Estimation Methods</h4>
                  <p className="text-sm text-[#1A202C]/60 mb-4">Master Unit Cost, Elemental, and Parametric estimating techniques.</p>
                  <Button size="sm" variant="outline" onClick={() => setActiveTab('Budget')}>Open Estimator</Button>
                </Card>
              </div>
            </section>
          </div>
        );
      case 'Learn':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Learn</h2>
              <p className="text-[#1A202C]/60">Construction stages visualizer</p>
            </header>
            <ConstructionVisualizer />
          </div>
        );
      case 'Budget':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Budget Estimator</h2>
              <p className="text-[#1A202C]/60">Professional construction cost estimation methods</p>
            </header>
            <BudgetCalculator />
          </div>
        );
      case 'Calculators':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Calculators</h2>
              <p className="text-[#1A202C]/60">Engineering and material calculators</p>
            </header>
            <Calculators />
          </div>
        );
      case 'Isometric':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Isometric View</h2>
              <p className="text-[#1A202C]/60">Interactive Building Structure</p>
            </header>
            <InfrastructureModel role="Student" />
          </div>
        );
      case 'Models':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Models</h2>
              <p className="text-[#1A202C]/60">Explore 3D infrastructure models</p>
            </header>
            <ProjectRecords />
          </div>
        );
      case 'Profile':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Profile</h2>
              <p className="text-[#1A202C]/60">Manage your student account</p>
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
