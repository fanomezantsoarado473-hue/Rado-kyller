// src/pages/ImpressionPage.js
import React, { useState } from 'react';

const ImpressionPage = () => {
  const [choix, setChoix] = useState('');

  const handlePrintNaissance = () => {
    // Logic hanonta na export-na ny actes de naissance
    alert('Impression des actes de naissance en préparation...');
    // ➕ azonao atao eto ny export PDF na Word
  };

  const handlePrintDeces = () => {
    // Logic hanonta na export-na ny actes de décès
    alert('Impression des actes de décès en préparation...');
    // ➕ azonao atao eto ny export PDF na Word
  };

  return (
    <div className="bg-white p-6 rounded shadow text-sm">
      <h2 className="text-lg font-bold mb-6 text-gray-800">Impression des Actes</h2>

      <div className="space-y-4">
        <button
          onClick={handlePrintNaissance}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded shadow"
        >
          📄 Imprimer les Actes de Naissance
        </button>

        <button
          onClick={handlePrintDeces}
          className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow"
        >
          ⚰️ Imprimer les Actes de Décès
        </button>
      </div>
    </div>
  );
};

export default ImpressionPage;
