import React, { useState } from 'react';

const ParametresPage = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('fr');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handlePasswordChange = () => {
    if (password === confirmPassword) {
      alert('Mot de passe modifié avec succès !');
      setPassword('');
      setConfirmPassword('');
    } else {
      alert('Les mots de passe ne correspondent pas.');
    }
  };

  const handleExport = (type) => {
    alert(`Exportation des données en format ${type}`);
  };

  return (
    <div className="p-4 space-y-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Paramètres</h2>

      {/* 🔐 Changer mot de passe */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Changer le mot de passe</h3>
        <div className="space-y-2">
          <input
            type="password"
            placeholder="Nouveau mot de passe"
            className="border p-2 w-full rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirmer le mot de passe"
            className="border p-2 w-full rounded"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button
            onClick={handlePasswordChange}
            className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
          >
            Modifier
          </button>
        </div>
      </div>

      {/* 🎨 Thème & langue */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Apparence & Langue</h3>
        <div className="flex items-center justify-between mb-2">
          <span>Mode sombre</span>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            className="w-5 h-5"
          />
        </div>
        <div className="mb-2">
          <label className="block mb-1">Langue</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="fr">Français</option>
            <option value="mg">Malagasy</option>
          </select>
        </div>
      </div>

      {/* 📁 Exporter */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Exporter les données</h3>
        <div className="flex gap-3">
          <button
            onClick={() => handleExport('PDF')}
            className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
          >
            Exporter en PDF
          </button>
          <button
            onClick={() => handleExport('Excel')}
            className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
          >
            Exporter en Excel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParametresPage;
