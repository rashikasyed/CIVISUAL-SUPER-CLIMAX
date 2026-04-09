import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Role, User, Project } from './types';
import { Sidebar } from './components/ui/Sidebar';
import { BottomNav } from './components/ui/BottomNav';
import { Login } from './components/Login';
import { SplashScreen } from './components/SplashScreen';
import { EngineerDashboard } from './components/dashboards/EngineerDashboard';
import { GovtDashboard } from './components/dashboards/GovtDashboard';
import { ClientDashboard } from './components/dashboards/ClientDashboard';
import { StudentDashboard } from './components/dashboards/StudentDashboard';
import { WorkerDashboard } from './components/dashboards/WorkerDashboard';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      name: 'C++ Cafe (College Canteen)',
      location: 'Syed Ammal Engineering College',
      description: 'A modern, high-capacity canteen facility for students and staff.',
      status: 'Completed',
      category: 'Educational',
      progress: 100,
      startDate: '2024-01-15',
      endDate: '2025-01-20',
      budget: 2500000,
      spent: 2425000,
    },
    {
      id: '2',
      name: 'College Seminar Hall',
      location: 'Syed Ammal Engineering College',
      description: 'A state-of-the-art seminar hall with 500+ seating capacity.',
      status: 'Completed',
      category: 'Educational',
      progress: 100,
      startDate: '2024-06-01',
      endDate: '2025-03-30',
      budget: 4500000,
      spent: 4350000,
    },
    {
      id: '3',
      name: 'New Student Canteen',
      location: 'Syed Ammal Engineering College',
      description: 'An additional dining facility to accommodate the growing student population.',
      status: 'In Progress',
      category: 'Educational',
      progress: 35,
      startDate: '2026-02-01',
      endDate: '2027-01-15',
      budget: 3500000,
      spent: 1250000,
    },
    {
      id: '4',
      name: 'NH-87 Four-Laning (Paramakudi–Ramanathapuram)',
      location: 'Madurai–Dhanushkodi Corridor',
      description: 'Upgrading 46.7 km to four lanes to reduce congestion for pilgrims and tourists. Approved ₹1,853.16 crore.',
      status: 'In Progress',
      category: 'Infrastructure',
      progress: 15,
      startDate: '2025-07-01',
      endDate: '2028-12-30',
      budget: 18531600000,
      spent: 2500000000,
    },
    {
      id: '5',
      name: 'Rameswaram Greenfield Airport',
      location: 'Keelakarai, Ramanathapuram',
      description: 'Establishment of a new airport near Rameswaram for enhanced connectivity and tourism.',
      status: 'Planning',
      category: 'Infrastructure',
      progress: 5,
      startDate: '2026-01-15',
      endDate: '2030-06-20',
      budget: 12000000000,
      spent: 500000000,
    },
    {
      id: '6',
      name: 'Pamban–Rameswaram Alternative Road',
      location: 'Pamban Channel',
      description: 'A 6.4 km-stretch project providing a new route between the island and the mainland.',
      status: 'Planning',
      category: 'Infrastructure',
      progress: 10,
      startDate: '2026-03-01',
      endDate: '2029-01-01',
      budget: 4500000000,
      spent: 100000000,
    },
    {
      id: '10',
      name: 'Nagapattinam–Thoothukudi ECR Widening',
      location: 'NH-32 (via Ramanathapuram)',
      description: 'Converting 332 km of the East Coast Road into four lanes to boost industrial development. ₹7,000 crore project.',
      status: 'In Progress',
      category: 'Infrastructure',
      progress: 25,
      startDate: '2024-11-15',
      endDate: '2028-05-20',
      budget: 70000000000,
      spent: 15000000000,
    },
    {
      id: '7',
      name: '1BHK Modern Apartment',
      location: 'Green View Residency',
      description: 'Compact and modern 1BHK for young professionals.',
      status: 'In Progress',
      category: 'Residential',
      progress: 80,
      startDate: '2025-03-01',
      endDate: '2026-05-15',
      budget: 2200000,
      spent: 1800000,
    },
    {
      id: '8',
      name: '2BHK Family Home',
      location: 'Sunset Boulevard',
      description: 'Spacious 2BHK with garden access.',
      status: 'In Progress',
      category: 'Residential',
      progress: 55,
      startDate: '2025-06-10',
      endDate: '2026-10-20',
      budget: 3800000,
      spent: 2100000,
    },
    {
      id: '9',
      name: '3BHK Luxury Villa',
      location: 'Elite Enclave',
      description: 'Premium 3BHK villa with private pool.',
      status: 'Planning',
      category: 'Residential',
      progress: 10,
      startDate: '2026-01-01',
      endDate: '2027-12-30',
      budget: 8500000,
      spent: 850000,
    }
  ]);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('civisual_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    // Hide splash screen after 3 seconds
    const timer = setTimeout(() => {
      setShowSplash(false);
      setIsAuthReady(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setActiveTab('Dashboard');
    localStorage.setItem('civisual_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('civisual_user');
  };

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen key="splash" />}
      </AnimatePresence>

      {!showSplash && isAuthReady && (
        <>
          {!user ? (
            <Login onLogin={handleLogin} />
          ) : (
            <div className="flex h-screen bg-white text-[#1A202C]">
              <Sidebar 
                currentRole={user.role} 
                onLogout={handleLogout} 
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                className="hidden md:flex" 
              />
              
              <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
                <div className="mx-auto max-w-7xl p-4 md:p-8">
                  {(() => {
                    switch (user.role) {
                      case 'Engineer':
                        return <EngineerDashboard user={user} projects={projects} setProjects={setProjects} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />;
                      case 'Govt Authority':
                        return <GovtDashboard user={user} projects={projects} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />;
                      case 'Client':
                        return <ClientDashboard user={user} projects={projects} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />;
                      case 'Student':
                        return <StudentDashboard user={user} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />;
                      case 'Worker':
                        return <WorkerDashboard user={user} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />;
                      default:
                        return <div>Dashboard not found</div>;
                    }
                  })()}
                </div>
              </main>

              <BottomNav currentRole={user.role} activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>
          )}
        </>
      )}
    </>
  );
}
