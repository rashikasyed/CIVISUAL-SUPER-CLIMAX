import { 
  LayoutDashboard, 
  HardHat, 
  Building2, 
  GraduationCap, 
  Users, 
  LogOut,
  Settings,
  UserCircle,
  Box,
  Bell,
  FileText,
  Calculator,
  Layers
} from 'lucide-react';
import { Role } from '../../types';
import { Button } from './Button';
import { cn } from '../../lib/utils';

interface SidebarProps {
  currentRole: Role;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  className?: string;
}

export function Sidebar({ currentRole, onLogout, activeTab, setActiveTab, className }: SidebarProps) {
  const getMenuItems = () => {
    switch (currentRole) {
      case 'Engineer':
        return [
          { icon: LayoutDashboard, label: 'Dashboard' },
          { icon: Building2, label: 'Projects' },
          { icon: HardHat, label: 'Materials' },
          { icon: Box, label: 'Isometric' },
          { icon: Bell, label: 'Alerts' },
          { icon: UserCircle, label: 'Profile' },
        ];
      case 'Govt Authority':
        return [
          { icon: LayoutDashboard, label: 'Dashboard' },
          { icon: Building2, label: 'Gov Projects' },
          { icon: FileText, label: 'Reports' },
          { icon: Box, label: 'Isometric' },
          { icon: Bell, label: 'Alerts' },
          { icon: UserCircle, label: 'Profile' },
        ];
      case 'Client':
        return [
          { icon: LayoutDashboard, label: 'Dashboard' },
          { icon: Building2, label: 'My Project' },
          { icon: FileText, label: 'Progress' },
          { icon: Box, label: 'Isometric' },
          { icon: Bell, label: 'Alerts' },
          { icon: UserCircle, label: 'Profile' },
        ];
      case 'Student':
        return [
          { icon: LayoutDashboard, label: 'Dashboard' },
          { icon: GraduationCap, label: 'Learn' },
          { icon: Calculator, label: 'Calculators' },
          { icon: Calculator, label: 'Budget' },
          { icon: Box, label: 'Isometric' },
          { icon: Layers, label: 'Models' },
          { icon: UserCircle, label: 'Profile' },
        ];
      default:
        return [
          { icon: LayoutDashboard, label: 'Dashboard' },
          { icon: UserCircle, label: 'Profile' },
        ];
    }
  };

  const menuItems = getMenuItems();

  return (
    <aside className={cn("flex h-full w-64 flex-col border-r border-[#E2E8F0] bg-[#F4F7F9] p-4", className)}>
      <div className="mb-8 flex items-center gap-3 px-2">
        {/* Logo removed as per request */}
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <Button
            key={item.label}
            variant={activeTab === item.label ? 'primary' : 'ghost'}
            onClick={() => setActiveTab(item.label)}
            className={cn(
              "w-full justify-start gap-3 px-3 py-2 transition-all",
              activeTab === item.label ? "bg-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/20" : "text-[#1A202C] hover:bg-[#E2E8F0]"
            )}
          >
            <item.icon className={cn("h-5 w-5", activeTab === item.label ? "text-white" : "text-[#FF6B00]")} />
            <span>{item.label}</span>
          </Button>
        ))}
      </nav>

      <div className="mt-auto border-t border-[#E2E8F0] pt-4">
        <Button
          variant="ghost"
          onClick={onLogout}
          className="w-full justify-start gap-3 px-3 py-2 text-red-600 hover:bg-red-50"
        >
          <LogOut className="h-5 w-5" />
          <span>Log Out</span>
        </Button>
      </div>
    </aside>
  );
}
