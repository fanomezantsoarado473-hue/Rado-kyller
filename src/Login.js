import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "./config";

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [showResetForm, setShowResetForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit =  (e) => {
    e.preventDefault();
    onLogin();

    /*try {
      const response = await fetch(API_URL + "login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });
      console.log(response);
      if (!response.ok) {
        const errorData = await response.json();
        console.error("Erreur API:", errorData);
        alert(`Erreur: ${JSON.stringify(errorData)}`);
        return null;
      }

      const data = await response.json();
      console.log("Utilisateur créé:", data);
      return data;
    } catch (err) {
      console.error("Erreur réseau:", err);
      alert("Erreur réseau, veuillez réessayer.");
      return null;
    }*/

    navigate("/");
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    alert(`Lien de réinitialisation envoyé à : ${email}`);
    setEmail("");
    setShowResetForm(false);
  };

  return (
    <div className="flex justify-center items-center min-h-screen w-full bg-gray-100">
      <div className="w-full max-w-md p-5 bg-white rounded-lg shadow-md mx-auto text-center">
        <div className="text-center mb-5">
          <img
            src="/antsirabe.jpg"
            alt="Logo Antsirabe"
            className="w-20 h-20 mb-2 mx-auto object-contain"
          />
          <h1 className="block text-sm font-semibold text-gray-700 mb-1">
            COMMUNE URBAINE D'ANTSIRABE
          </h1>
        </div>

        {!showResetForm ? (
          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Email
              </label>
              <input
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                type="email"
                placeholder="example@email.com"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-sm font-semibold text-gray-700">
                  Mot de passe
                </label>
                <button
                  type="button"
                  onClick={() => setShowResetForm(true)}
                  className="block text-sm font-semibold text-gray-700 mb-1"
                >
                  Mot de passe oublié
                </button>
              </div>
              <input
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                type="password"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4"
              />
              <label className="text-sm text-gray-600">Souvenir Moi</label>
            </div>
            <button
              type="submit"
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg font-semibold shadow-sm transition duration-200"
            >
              Se connecter
            </button>
          </form>
        ) : (
          <>
            <h2 className="block text-sm font-semibold text-gray-700 mb-1">
              Réinitialiser le mot de passe
            </h2>
            <form onSubmit={handleResetSubmit} className="space-y-5 text-left">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Adresse e-mail
                </label>
                <input
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg font-semibold shadow-sm"
              >
                Envoyer le lien
              </button>
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowResetForm(false)}
                  className="text-sm text-gray-600 hover:underline"
                >
                  Retour à la connexion
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;
