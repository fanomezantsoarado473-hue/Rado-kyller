import './index.css';
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';

import {
  HomeIcon, UserIcon, HeartIcon, UsersIcon,
  Cog6ToothIcon, BellIcon, MagnifyingGlassIcon,
  ArrowRightOnRectangleIcon,
  ClockIcon, CheckBadgeIcon, UserPlusIcon,
  UserMinusIcon, XCircleIcon
} from '@heroicons/react/24/outline';

import { Bar, Line, Pie } from 'react-chartjs-2';
import { Chart as ChartJS } from 'chart.js/auto';

import UserManagementApp from './pages/UserPage';
import NaissancePage from './pages/NaissancePage';
import ParametresPage from './pages/ParametresPage';
import DecesPage from './pages/DecesPage';
import Login from './Login';  // Izay ilay fichier Login.js ao amin'ny src/
import ImpressionPage from './pages/ImpressionPage'; // ➕ Import


const countNaissancesParMois = (naissances) => {
  const counts = Array(12).fill(0);
  naissances.forEach(({ date_naissance, dateNaissance }) => {
    const dateStr = date_naissance || dateNaissance;
    if (!dateStr) return;
    const month = new Date(dateStr).getMonth();
    counts[month]++;
  });
  return counts;
};

const countDecesParMois = (deces) => {
  const counts = Array(12).fill(0);
  deces.forEach((item) => {
    const rawDate = item.fahaDate || item.dateDeces || item.date || item.date_deces;
    if (!rawDate) return;
    const date = new Date(rawDate);
    if (!isNaN(date)) {
      const month = date.getMonth();
      counts[month]++;
    }
  });
  return counts;
};

// Fonction automatique manisa ny statut ao amin'ny naissances
const countByStatus = (naissances) => {
  const statusCounts = {
    enregistre: 0,
    en_attente: 0,
    refuse: 0,
  };

  naissances.forEach(({ statut }) => {
    if (!statut) return;
    const statutLower = statut.toLowerCase();
    if (statutLower.includes('enregistre')) statusCounts.enregistre++;
    else if (statutLower.includes('attente')) statusCounts.en_attente++;
    else if (statutLower.includes('refus')) statusCounts.refuse++;
  });

  return statusCounts;
};

const StatCard = ({
  title, value, percentage, icon: Icon,
  mainColorClass, iconBgColorClass,
}) => (
  <div className="rounded p-3 shadow flex items-center justify-between bg-gray-800 text-white">
    <div className="flex flex-col">
      <span className="text-xs font-medium text-gray-400">{title}</span>
      <span className="text-xl font-bold">{value}</span>
      <span className={`text-xs ${mainColorClass} opacity-80`}>{percentage}</span>
    </div>
    <div className={`p-1 rounded-full ${iconBgColorClass}`}>
      <Icon className="h-4 w-4 text-white" />
    </div>
  </div>
);

const Dashboard = ({ naissances, deces }) => {
  const naissanceCounts = countNaissancesParMois(naissances);
  const deathCounts = countDecesParMois(deces);

  const { enregistre, en_attente, refuse } = countByStatus(naissances);

  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Juil', 'Août', 'Sept', 'Oct', 'Nov', 'Déc'];

  const birthData = {
    labels,
    datasets: [{
      label: 'Naissances',
      backgroundColor: 'rgba(59,130,246,0.6)',
      borderColor: 'rgba(59,130,246,1)',
      data: naissanceCounts,
      tension: 0.4,
    }],
  };

  const deathData = {
    labels,
    datasets: [{
      label: 'Décès',
      backgroundColor: 'rgba(239,68,68,0.6)',
      borderColor: 'rgba(239,68,68,1)',
      data: deathCounts,
      tension: 0.4,
    }],
  };

  const statusData = {
    labels: ['Enregistré', 'En Attente', 'Refusé'],
    datasets: [{
      label: 'Statut des Actes',
      data: [enregistre, en_attente, refuse],
      backgroundColor: ['#22C55E', '#FACC15', '#EF4444'],
      hoverOffset: 4,
    }],
  };

  return (
    <>
      <h1 className="text-xl font-bold text-gray-800 mb-4">Tableau de bord</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <StatCard title="Actes Enregistrés" value={enregistre} percentage="+12%" icon={CheckBadgeIcon} mainColorClass="text-green-400" iconBgColorClass="bg-green-500" />
        <StatCard title="Actes en Attente" value={en_attente} percentage="+3%" icon={ClockIcon} mainColorClass="text-yellow-400" iconBgColorClass="bg-yellow-500" />
        <StatCard title="Actes Refusés" value={refuse} percentage="-1%" icon={XCircleIcon} mainColorClass="text-red-400" iconBgColorClass="bg-red-500" />
        <StatCard title="Actes de Décès" value={deces.length} percentage="-5%" icon={UserMinusIcon} mainColorClass="text-blue-400" iconBgColorClass="bg-blue-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-5">
        <div className="lg:col-span-2 bg-white p-3 rounded shadow">
          <h2 className="text-base font-semibold mb-2">Tendances des Naissances</h2>
          <div className="h-64">
            <Line data={birthData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
        <div className="bg-white p-3 rounded shadow">
          <h2 className="text-base font-semibold mb-2">Répartition des Actes</h2>
          <div className="h-64 flex items-center justify-center">
            <Pie data={statusData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      <div className="bg-white p-3 rounded shadow">
        <h2 className="text-base font-semibold mb-2">Tendances des Décès</h2>
        <div className="h-64">
          <Bar data={deathData} options={{ maintainAspectRatio: false }} />
        </div>
      </div>
    </>
  );
};
const Sidebar = () => (
  <div className="fixed top-20 inset-y-0 left-0 w-48 bg-gray-800 text-white p-3 space-y-3 z-50 text-sm overflow-auto" style={{ height: 'calc(100vh - 5rem)' }}>
    <div className="flex items-center space-x-1 mb-4">
      <HomeIcon className="h-4 w-4 text-blue-400" />
      <span className="text-base font-semibold">Dashboard</span>
    </div>
    <nav className="space-y-1">
      <Link to="/naissance" className="flex items-center gap-2 text-gray-300 hover:bg-gray-700 hover:text-white p-2 rounded-md">
        <UserIcon className="h-4 w-4" /> <span>Actes de naissance</span>
      </Link>
      <Link to="/deces" className="flex items-center gap-2 text-gray-300 hover:bg-gray-700 hover:text-white p-2 rounded-md">
        <HeartIcon className="h-4 w-4" /> <span>Actes de décès</span>
      </Link>
      <Link to="/impression" className="flex items-center gap-2 text-gray-300 hover:bg-gray-700 hover:text-white p-2 rounded-md">
    <UserMinusIcon className="h-4 w-4" /> <span>Impression</span>
  </Link>
      <Link to="/utilisateur" className="flex items-center gap-2 text-gray-300 hover:bg-gray-700 hover:text-white p-2 rounded-md">
        <UsersIcon className="h-4 w-4" /> <span>Utilisateurs</span>
      </Link>
      <Link to="/parametres" className="flex items-center gap-2 text-gray-300 hover:bg-gray-700 hover:text-white p-2 rounded-md">
        <Cog6ToothIcon className="h-4 w-4" /> <span>Paramètres</span>
      </Link>
    </nav>
  </div>
);

const Header = ({ onLogout, notifications, clearNotifications }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  return (
    <header className="bg-white shadow px-6 py-3 flex justify-between items-center fixed top-0 left-0 w-full z-40 h-20 border-b border-gray-200">
      <div className="flex items-center space-x-3">
        <img src="/Antsirabe.jpg" alt="Logo Antsirabe" className="h-12 w-auto rounded shadow-sm" />
        <span className="text-xl font-semibold text-gray-800">Commune Urbaine d'Antsirabe</span>
      </div>
      <div className="relative flex items-center w-full max-w-xs">
        <MagnifyingGlassIcon className="absolute left-2 h-4 w-4 text-gray-400" />
        <input type="text" placeholder="Rechercher..." className="pl-8 pr-3 py-1 w-full border border-gray-300 rounded" />
      </div>
      <div className="flex items-center space-x-4">
        <button className="relative p-1 text-gray-600 hover:text-gray-800" onClick={() => setShowNotifications(!showNotifications)}>
          <BellIcon className="h-5 w-5" />
          {notifications.length > 0 && (
            <span className="absolute -top-1 -right-1 px-1 py-0.5 text-[10px] font-bold text-white bg-red-600 rounded-full">
              {notifications.length}
            </span>
          )}
        </button>
        {showNotifications && (
          <div className="absolute top-16 right-24 mt-2 w-64 bg-white rounded-md shadow-lg z-50 border border-gray-200">
            <div className="py-1">
              {notifications.length === 0 ? (
                <p className="text-gray-500 px-4 py-2">Aucune nouvelle notification.</p>
              ) : (
                <>
                  {notifications.map((notif, index) => (
                    <div key={index} className="px-4 py-2 text-sm text-gray-700 border-b border-gray-100 last:border-b-0">
                      {notif.message}
                      <span className="block text-xs text-gray-500">{new Date(notif.timestamp).toLocaleTimeString()}</span>
                    </div>
                  ))}
                  <button onClick={clearNotifications} className="w-full text-center py-2 text-sm text-blue-600 hover:bg-gray-100 rounded-b-md">
                    Effacer tout
                  </button>
                </>
              )}
            </div>
          </div>
        )}
        <div className="flex items-center gap-2">
          <img className="h-8 w-8 rounded-full object-cover border-2 border-blue-400" src="https://placehold.co/40x40/FF5733/FFFFFF?text=AFR" alt="User Avatar" />
          <span className="text-gray-700 font-medium">Fanomezantsoa Rado</span>
        </div>
        <button onClick={onLogout} className="flex items-center gap-1 text-red-600 hover:text-red-800">
          <ArrowRightOnRectangleIcon className="h-5 w-5" />
          <span className="text-sm">Déconnexion</span>
        </button>
      </div>
    </header>
  );
};

const UserPage = ({ onAddNotification }) => <UserManagementApp onAddNotification={onAddNotification} />;

function App() {
  //const navigate = useNavigate(); 
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('isAuthenticated') === 'true');
  const [naissances, setNaissances] = useState([]);
  const [deces, setDeces] = useState([]);
  const [language, setLanguage] = useState('fr');
  const [notifications, setNotifications] = useState([]);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
  };

  const addNotification = (notif) => {
    setNotifications((prev) => [...prev, { ...notif, timestamp: notif.timestamp || new Date() }]);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };
  // Fetch naissances
  useEffect(() => {
    fetch('http://localhost:8000/api/naissances/')
      .then(res => {
        if (!res.ok) throw new Error('Erreur récupération naissances');
        return res.json();
      })
      .then(data => setNaissances(data))
      .catch(err => console.error(err));
  }, []);

  // Fetch deces
  useEffect(() => {
    fetch('http://localhost:8000/api/deces/')
      .then(res => {
        if (!res.ok) throw new Error('Erreur récupération deces');
        return res.json();
      })
      .then(data => setDeces(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <Router>
      {isAuthenticated && <Sidebar />}
      <div className={`flex min-h-screen font-sans bg-gray-50 ${isAuthenticated ? 'ml-48 pt-20' : ''}`}>
        {isAuthenticated ? (
          <div className="flex-1">
            <Header onLogout={handleLogout} notifications={notifications} clearNotifications={clearNotifications} />
            <main className="p-4 bg-gray-100 min-h-screen text-sm">
              <Routes>
                <Route path="/" element={<Dashboard naissances={naissances} deces={deces} />} />
                <Route path="/naissance" element={<NaissancePage naissances={naissances} setNaissances={setNaissances} onAddNotification={addNotification} />} />
                <Route path="/deces" element={<DecesPage deces={deces} setDeces={setDeces} />} />
                <Route path="/utilisateur" element={<UserPage onAddNotification={addNotification} />} />
                <Route path="/parametres" element={<ParametresPage language={language} setLanguage={setLanguage} />} />
                <Route path="*" element={<Navigate to="/" replace />} />
                <Route path="/impression" element={<ImpressionPage />} />

              </Routes>
            </main>
          </div>
        ) : (
          <Routes>
            <Route path="/login" element={<Login onLogin={() => { localStorage.setItem('isAuthenticated', 'true'); setIsAuthenticated(true); }} />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        )}
      </div>
    </Router>
  );
}

export default App;
