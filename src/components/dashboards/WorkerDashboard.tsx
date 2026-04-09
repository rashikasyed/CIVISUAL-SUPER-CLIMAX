import { useState } from 'react';
import { Clock, CheckSquare, AlertCircle, LogIn, LogOut } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { User, Task } from '../../types';
import { cn } from '../../lib/utils';

interface WorkerDashboardProps {
  user: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export function WorkerDashboard({ user, activeTab, setActiveTab, onLogout }: WorkerDashboardProps) {
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Excavation for Foundation A', completed: true },
    { id: '2', title: 'Rebar placement for Column C1', completed: false },
    { id: '3', title: 'Material unloading (Cement)', completed: false },
  ]);

  const [sosActivated, setSosActivated] = useState(false);

  const handleSOS = () => {
    setSosActivated(true);
    console.log("SOS Alert sent to engineer: engineer@civisual.com");
    setTimeout(() => setSosActivated(false), 5000);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return (
          <div className="space-y-8">
            <header>
              <h1 className="text-3xl font-bold text-[#1A202C]">👷 Worker</h1>
              <p className="text-lg font-medium text-[#1A202C]">Worker Dashboard</p>
              <p className="text-[#1A202C]/60">Welcome back — monitor your shift and tasks</p>
            </header>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              <Card className="flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-2 text-2xl">⏰</div>
                <div className={cn("text-lg font-bold", isClockedIn ? "text-green-600" : "text-red-600")}>
                  {isClockedIn ? "IN" : "OUT"}
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">Shift</div>
              </Card>
              <Card className="flex flex-col items-center justify-center p-6 text-center">
                <div className="mb-2 text-2xl">✅</div>
                <div className="text-lg font-bold">{tasks.filter(t => t.completed).length}/{tasks.length}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">Tasks</div>
              </Card>
              <Card className="flex flex-col items-center justify-center p-6 text-center border-red-100 cursor-pointer hover:bg-red-50 transition-all" onClick={handleSOS}>
                <div className="mb-2 text-2xl">🚨</div>
                <div className="text-lg font-bold text-red-600">SOS</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1A202C]/40">Emergency</div>
              </Card>
            </div>

            <section>
              <h3 className="text-xl font-bold mb-4">Current Shift</h3>
              <Card className="p-6 text-center">
                <p className="text-sm text-[#1A202C]/60 mb-4">You are currently {isClockedIn ? "working" : "off-duty"}</p>
                <div className="flex gap-4 justify-center">
                  {!isClockedIn ? (
                    <Button onClick={() => setIsClockedIn(true)} className="gap-2">
                      <LogIn className="h-4 w-4" /> Clock In
                    </Button>
                  ) : (
                    <Button variant="secondary" onClick={() => setIsClockedIn(false)} className="gap-2">
                      <LogOut className="h-4 w-4" /> Clock Out
                    </Button>
                  )}
                </div>
              </Card>
            </section>
          </div>
        );
      case 'Tasks':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Daily Tasks</h2>
              <p className="text-[#1A202C]/60">Complete your assigned work</p>
            </header>
            <Card className="p-6">
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div 
                    key={task.id} 
                    onClick={() => toggleTask(task.id)}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-all",
                      task.completed ? "bg-green-50 border-green-200" : "bg-white border-[#E2E8F0] hover:border-[#FF6B00]"
                    )}
                  >
                    <div className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-md border-2",
                      task.completed ? "bg-green-600 border-green-600 text-white" : "border-[#E2E8F0]"
                    )}>
                      {task.completed && <CheckSquare className="h-4 w-4" />}
                    </div>
                    <span className={cn("font-medium", task.completed && "text-green-900 line-through opacity-50")}>
                      {task.title}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        );
      case 'Attendance':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Attendance History</h2>
              <p className="text-[#1A202C]/60">Your working hours record</p>
            </header>
            <Card className="p-6">
              <div className="space-y-4">
                {[
                  { date: 'Apr 03, 2026', in: '08:00 AM', out: '05:00 PM', total: '9h' },
                  { date: 'Apr 02, 2026', in: '08:15 AM', out: '05:10 PM', total: '8h 55m' },
                  { date: 'Apr 01, 2026', in: '07:55 AM', out: '05:05 PM', total: '9h 10m' },
                ].map((record, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-[#F4F7F9] rounded-xl">
                    <div>
                      <p className="font-bold">{record.date}</p>
                      <p className="text-xs text-[#1A202C]/60">{record.in} - {record.out}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#FF6B00]">{record.total}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        );
      case 'Profile':
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-2xl font-bold">Profile</h2>
              <p className="text-[#1A202C]/60">Manage your worker account</p>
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
      {sosActivated && (
        <div className="fixed top-4 right-4 z-50 animate-bounce rounded-lg bg-red-600 p-4 text-white shadow-2xl">
          <p className="font-bold">🚨 SOS ALERT SENT!</p>
          <p className="text-xs">Respected Engineer has been notified via Email & Message.</p>
        </div>
      )}
      {renderContent()}
    </div>
  );
}
