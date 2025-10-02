import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LoginPage } from './components/LoginPage';
import { POSTerminal } from './components/POSTerminal';
import { KitchenDisplay } from './components/KitchenDisplay';
import { TableManagement } from './components/TableManagement';
import { Dashboard } from './components/Dashboard';
import {
  LayoutDashboard,
  UtensilsCrossed,
  ChefHat,
  TableProperties,
  LogOut,
  Menu
} from 'lucide-react';

type View = 'dashboard' | 'pos' | 'kitchen' | 'tables';

function MainApp() {
  const { user, userProfile, signOut } = useAuth();
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!user || !userProfile) {
    return <LoginPage />;
  }

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'pos', name: 'POS Terminal', icon: UtensilsCrossed },
    { id: 'kitchen', name: 'Kitchen Display', icon: ChefHat },
    { id: 'tables', name: 'Table Management', icon: TableProperties },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      <aside
        className={`bg-gray-900 text-white transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="p-4 border-b border-gray-800">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center p-2 hover:bg-gray-800 rounded-lg transition"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as View)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  currentView === item.id
                    ? 'bg-teal-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="font-medium">{item.name}</span>}
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
          {sidebarOpen && (
            <div className="mb-3 px-2">
              <p className="text-sm font-medium text-white">{userProfile.full_name}</p>
              <p className="text-xs text-gray-400">{userProfile.role}</p>
            </div>
          )}
          <button
            onClick={handleSignOut}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 transition"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-hidden">
        {currentView === 'dashboard' && <Dashboard />}
        {currentView === 'pos' && <POSTerminal />}
        {currentView === 'kitchen' && <KitchenDisplay />}
        {currentView === 'tables' && <TableManagement />}
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;
