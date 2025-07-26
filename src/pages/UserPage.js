import React, { useState, useEffect } from "react";

const rolesDisponibles = ["Admin", "Agent", "Superviseur"];

const API_URL = "http://localhost:8000/api/utilisateurs/"; // ovay araka ny URL-nao

// Custom Confirmation Modal Component
const ConfirmationModal = ({ message, onConfirm, onCancel }) => (
  <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full">
      <p className="text-lg font-semibold mb-4">{message}</p>
      <div className="flex justify-end gap-3">
        <button
          onClick={onCancel}
          className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
        >
          Annuler
        </button>
        <button
          onClick={onConfirm}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Confirmer
        </button>
      </div>
    </div>
  </div>
);

function UserForm({ onSave, userEditing, onCancel }) {
  const [user, setUser] = useState({
    nom: "",
    prenom: "",
    email: "",
    role: "Agent",
    motdepasse: "",
    actif: true,
  });

  useEffect(() => {
    if (userEditing) {
      setUser({
        ...userEditing,
        motdepasse: "", // ne pas pré-remplir mot de passe
      });
    } else {
      setUser({ nom: "", prenom: "", email: "", role: "Agent", motdepasse: "", actif: true });
    }
  }, [userEditing]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user.nom.trim() || !user.prenom.trim() || !user.email.trim()) {
      alert("Veuillez remplir tous les champs obligatoires");
      return;
    }
    if (!userEditing && !user.motdepasse.trim()) {
      alert("Le mot de passe est obligatoire pour un nouvel utilisateur");
      return;
    }
    onSave(user);
  };

  return (
    <form onSubmit={handleSubmit} className="border p-4 rounded bg-gray-50 mb-6 max-w-2xl mx-auto">
      <h2 className="text-xl mb-4 font-semibold">{userEditing ? "Modifier Utilisateur" : "Ajouter Utilisateur"}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          name="nom"
          type="text"
          placeholder="Nom *"
          value={user.nom}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="prenom"
          type="text"
          placeholder="Prénom *"
          value={user.prenom}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="email"
          type="email"
          placeholder="Email *"
          value={user.email}
          onChange={handleChange}
          className="border p-2 rounded"
          disabled={!!userEditing}
        />
        <select
          name="role"
          value={user.role}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          {rolesDisponibles.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        {!userEditing && (
          <input
            name="motdepasse"
            type="password"
            placeholder="Mot de passe *"
            value={user.motdepasse}
            onChange={handleChange}
            className="border p-2 rounded"
          />
        )}
        {userEditing && (
          <label className="flex items-center space-x-2">
            <input
              name="actif"
              type="checkbox"
              checked={user.actif}
              onChange={handleChange}
            />
            <span>Actif</span>
          </label>
        )}
      </div>
      <div className="mt-4 flex gap-4">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          {userEditing ? "Sauvegarder" : "Ajouter"}
        </button>
        {userEditing && (
          <button type="button" onClick={onCancel} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}

function UserTable({ utilisateurs, onEdit, onDelete }) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  const confirmDelete = (user) => {
    setUserToDelete(user);
    setShowConfirmModal(true);
  };

  const handleConfirm = () => {
    onDelete(userToDelete.id);
    setShowConfirmModal(false);
    setUserToDelete(null);
  };

  const handleCancel = () => {
    setShowConfirmModal(false);
    setUserToDelete(null);
  };

  return (
    <>
      <table className="w-full max-w-6xl mx-auto border-collapse border border-gray-300 text-sm">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Nom</th>
            <th className="border p-2">Prénom</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Rôle</th>
            <th className="border p-2">Statut</th>
            <th className="border p-2">Date d'inscription</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {utilisateurs.length === 0 && (
            <tr>
              <td colSpan={7} className="text-center p-4">Aucun utilisateur trouvé</td>
            </tr>
          )}
          {utilisateurs.map((u) => (
            <tr key={u.id} className={u.actif ? "" : "bg-red-100 text-red-700"}>
              <td className="border p-2">{u.nom}</td>
              <td className="border p-2">{u.prenom}</td>
              <td className="border p-2">{u.email}</td>
              <td className="border p-2">{u.role}</td>
              <td className="border p-2">{u.actif ? "Actif" : "Inactif"}</td>
              <td className="border p-2">{new Date(u.dateInscription).toLocaleDateString()}</td>
              <td className="border p-2 flex justify-center gap-2">
                <button
                  onClick={() => onEdit(u)}
                  className="text-blue-600 hover:underline"
                  title="Modifier"
                >
                  ✏️
                </button>
                <button
                  onClick={() => confirmDelete(u)}
                  className="text-red-600 hover:underline"
                  title="Supprimer"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {showConfirmModal && userToDelete && (
        <ConfirmationModal
          message={`Supprimer l'utilisateur ${userToDelete.nom} ${userToDelete.prenom} ?`}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}
    </>
  );
}

export default function UserManagementApp({ onAddNotification }) {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);

  // Fonction async pour créer un utilisateur
  const createUser = async (user) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nom: user.nom,
          prenom: user.prenom,
          email: user.email,
          role: user.role,
          motdepasse: user.motdepasse, // attention au nom champ côté backend, ici on suppose 'motdepasse'
          actif: user.actif,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Erreur API:', errorData);
        alert(`Erreur: ${JSON.stringify(errorData)}`);
        return null;
      }

      const data = await response.json();
      console.log('Utilisateur créé:', data);
      return data;
    } catch (err) {
      console.error('Erreur réseau:', err);
      alert("Erreur réseau, veuillez réessayer.");
      return null;
    }
  };

  // Fonction async pour modifier un utilisateur
  const updateUser = async (user) => {
    try {
      const response = await fetch(`${API_URL}${user.id}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nom: user.nom,
          prenom: user.prenom,
          email: user.email,
          role: user.role,
          actif: user.actif,
          // Pas de motdepasse pour la modif sauf si tu veux ajouter ce champ ici
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Erreur API:', errorData);
        alert(`Erreur: ${JSON.stringify(errorData)}`);
        return null;
      }

      const data = await response.json();
      console.log('Utilisateur modifié:', data);
      return data;
    } catch (err) {
      console.error('Erreur réseau:', err);
      alert("Erreur réseau, veuillez réessayer.");
      return null;
    }
  };

  // Charger la liste des utilisateurs depuis l'API
  const fetchUtilisateurs = () => {
    setLoading(true);
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors du chargement des utilisateurs");
        return res.json();
      })
      .then((data) => {
        setUtilisateurs(data);
      })
      .catch((err) => {
        alert(err.message);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUtilisateurs();
  }, []);

  // Ajouter ou modifier utilisateur via API
  const handleSave = async (user) => {
    if (user.id) {
      // Modifier
      const updatedUser = await updateUser(user);
      if (updatedUser) {
        fetchUtilisateurs();
        setEditingUser(null);
      }
    } else {
      // Ajouter
      const newUser = await createUser(user);
      if (newUser) {
        setUtilisateurs((prev) => [...prev, newUser]);
        setEditingUser(null);
        if (onAddNotification) {
          onAddNotification(`Nouvel utilisateur ajouté : ${newUser.prenom} ${newUser.nom}`);
        }
      }
    }
  };

  // Supprimer utilisateur via API
  const handleDelete = (id) => {
    if (!window.confirm("Confirmer la suppression ?")) return;
    fetch(`${API_URL}${id}/`, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          setUtilisateurs((prev) => prev.filter((u) => u.id !== id));
          if (editingUser && editingUser.id === id) {
            setEditingUser(null);
          }
        } else {
          throw new Error("Erreur lors de la suppression");
        }
      })
      .catch((err) => alert(err.message));
  };

  return (
    <div className="max-w-7xl mx-auto p-4 font-sans">
      <h1 className="text-3xl font-bold mb-6 text-center">Gestion des Utilisateurs</h1>
      {loading ? (
        <p className="text-center">Chargement des utilisateurs...</p>
      ) : (
        <>
          <UserForm onSave={handleSave} userEditing={editingUser} onCancel={() => setEditingUser(null)} />
          <UserTable utilisateurs={utilisateurs} onEdit={setEditingUser} onDelete={handleDelete} />
        </>
      )}
    </div>
  );
}
