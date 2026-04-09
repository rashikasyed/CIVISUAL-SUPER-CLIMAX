import { 
  LayoutDashboard, 
  HardHat, 
  Building2, 
  GraduationCap, 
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

interface BottomNavProps {
  currentRole: Role;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  className?: string;
}

export function BottomNav({ currentRole, activeTab, setActiveTab, className }: BottomNavProps) {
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
    <nav className={cn("fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-[#E2E8F0] bg-white px-2 md:hidden", className)}>
      {menuItems.map((item) => (
        <Button
          key={item.label}
          variant="ghost"
          onClick={() => setActiveTab(item.label)}
          className={cn(
            "flex h-full flex-1 flex-col items-center justify-center gap-1 rounded-none p-0 transition-all",
            activeTab === item.label ? "text-[#FF6B00]" : "text-[#1A202C]/40"
          )}
        >
          <item.icon className={cn("h-5 w-5", activeTab === item.label ? "text-[#FF6B00]" : "text-[#1A202C]/40")} />
          <span className="text-[9px] font-bold uppercase tracking-tighter">{item.label}</span>
        </Button>
      ))}
    </nav>
  );
}
