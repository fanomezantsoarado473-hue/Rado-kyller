import React, { useState, useEffect } from 'react';
import { saveAs } from 'file-saver';
import Docxtemplater from 'docxtemplater';
import PizZip from 'pizzip';
import { XMarkIcon, PlusIcon } from "@heroicons/react/24/outline";

const API_URL = "http://localhost:8000/api/deces/";

const DecesPage = () => {
  const [deces, setDeces] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    fahaNum: '',
    fahaDate: '',
    soraPahatetesanaDate: '',
    decedentName: '',
    decedentGender: '',
    decedentJob: '',
    decedentBirthplace: '',
    decedentBirthDate: '',
    decedentResidence: '',
    fatherName: '',
    motherName: '',
    declarationDate: '',
    declarationTime: '',
    declarerName: '',
    declarerJob: '',
    declarerBirthplace: '',
    declarerBirthDate: '',
    declarerResidence: '',
    declarationLocation: 'Antsirabe',
    currentDate: new Date().toLocaleDateString('fr-FR'),
    currentTime: new Date().toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  });

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setDeces(data))
      .catch(err => console.error("Erreur lors du GET:", err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  function loadFile(url, callback) {
    fetch(url)
      .then(response => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.arrayBuffer();
      })
      .then(content => callback(null, content))
      .catch(err => callback(err));
  }

  const generateDocument = (data) => {
    loadFile('/templates/death_certificate_template.docx', (error, content) => {
      if (error) {
        alert('Erreur lors du chargement du modèle: ' + error.message);
        return;
      }
      const zip = new PizZip(content);
      const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true });

      doc.setData({
        faha_num: data.fahaNum,
        faha_date: data.fahaDate,
        sora_pahatetesana_date: data.soraPahatetesanaDate,
        decedent_name: data.decedentName,
        decedent_gender: data.decedentGender,
        decedent_job: data.decedentJob,
        decedent_birthplace: data.decedentBirthplace,
        decedent_birthdate: data.decedentBirthDate,
        decedent_residence: data.decedentResidence,
        father_name: data.fatherName,
        mother_name: data.motherName,
        declaration_date: data.declarationDate,
        declaration_time: data.declarationTime,
        declarer_name: data.declarerName,
        declarer_job: data.declarerJob,
        declarer_birthplace: data.declarerBirthplace,
        declarer_birthdate: data.declarerBirthDate,
        declarer_residence: data.declarerResidence,
        declaration_location: data.declarationLocation,
        current_date: data.currentDate,
        current_time: data.currentTime,
      });

      try {
        doc.render();
      } catch (err) {
        console.error('Erreur de rendu:', err);
        alert('Erreur de génération. Voir la console.');
        return;
      }

      const out = doc.getZip().generate({
        type: 'blob',
        mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        compression: 'DEFLATE',
      });

      saveAs(out, `Kopia_Acte_Deces_${data.decedentName.replace(/\s/g, '_')}.docx`);
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    })
      .then(res => {
        if (!res.ok) {
          throw new Error("Erreur lors du POST");
        }
        return res.json();
      })
      .then(data => {
        alert(data.message); // Afaka soloina toast koa
        setDeces([data.data, ...deces]);
        setShowModal(false);
        resetForm();
      })
      
      .catch(err => {
        console.error("Erreur lors de l'envoi:", err);
        alert("Tsy afaka nandefa angona.");
      });
  };

  const resetForm = () => {
    setFormData({
      fahaNum: '',
      fahaDate: '',
      soraPahatetesanaDate: '',
      decedentName: '',
      decedentGender: '',
      decedentJob: '',
      decedentBirthplace: '',
      decedentBirthDate: '',
      decedentResidence: '',
      fatherName: '',
      motherName: '',
      declarationDate: '',
      declarationTime: '',
      declarerName: '',
      declarerJob: '',
      declarerBirthplace: '',
      declarerBirthDate: '',
      declarerResidence: '',
      declarationLocation: 'Antsirabe',
      currentDate: new Date().toLocaleDateString('fr-FR'),
      currentTime: new Date().toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  };

  const exportToWord = (data) => {
    generateDocument(data);
  };

  return (
    <div className="p-4 text-sm">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-semibold">Famoronana Kopian'ny Acte de Décès</h2>
          <p className="text-gray-500">{deces.length} acte(s) voarakitra</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => deces.length > 0 && exportToWord(deces[0])}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            disabled={deces.length === 0}
          >
            Alefaso ho Word (rakitra farany)
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            <PlusIcon className="h-4 w-4" /> Vaovao
          </button>
        </div>
      </div>

      <div className="bg-white rounded shadow overflow-auto max-h-[350px]">
        <table className="w-full text-left text-xs">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-2">N° Faha</th>
              <th className="p-2">Anaran'ny Nodimandry</th>
              <th className="p-2">Daty Nahafatesana</th>
              <th className="p-2">Ray/Reny</th>
              <th className="p-2">Toerana Nahafatesana</th>
            </tr>
          </thead>
          <tbody>
            {deces.map((d, i) => (
              <tr key={i} className="border-t hover:bg-gray-50">
                <td className="p-2 font-medium">{d.fahaNum}</td>
                <td className="p-2">{d.decedentName}</td>
                <td className="p-2">{d.fahaDate}</td>
                <td className="p-2">R: {d.fatherName} / M: {d.motherName}</td>
                <td className="p-2">{d.decedentResidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {deces.length > 0 && (
        <div className="font-[Times_New_Roman] text-[11pt] leading-[1.5] w-[21cm] mx-auto p-[2cm] box-border relative mt-8 bg-white shadow">
          <div className="text-center mb-5">
            <p className="font-bold">REPOBLIKAN'I MADAGASIKARA</p>
            <p>Fitiavana - Tanindrazana - Fandrosoana</p>
          </div>

          <h1 className="text-center text-[14pt] mt-[30px] mb-[40px]">KOPIAN'NY SORA-PAHAFATESANA</h1>

          <div className="flex justify-between items-start mt-5">
            <div className="w-[30%] pr-5">
              <p className="font-bold mb-1">COMMUNE URBAINE ANTSIRABE</p>
              <p className="font-bold mb-1">SERVICE ETAT CIVIL</p>
              <img
                src="/Antsirabe.jpg"
                alt="Logo Commune Urbaine Antsirabe"
                className="mb-3 w-24 h-auto"
              />
              <p className="mb-[2px]">JR</p>
              <p className="mb-[2px]">Faha : {deces[0].fahaNum}</p>
              <p className="mb-[2px]">Daty Faha : {deces[0].fahaDate}</p>
              <p className="mb-[2px]">Sora-pahatetesana : {deces[0].soraPahatetesanaDate}</p>
              <p className="font-bold mb-[2px]">{deces[0].decedentName}</p>
              <p className="mb-[2px]">{deces[0].decedentGender}</p>
              <p className="mb-[2px]">Teraka tamin'ny : {deces[0].decedentBirthDate}</p>
              <div className="mt-8">
                <p>TSY ASIANA HAJIA</p>
                <p>Art-416/CGET</p>
              </div>
            </div>

            <div className="w-[65%]">
              <p className="ml-[1em] -indent-[1em] mb-2 text-justify">
                - Natao tamin'ny Bokim-piankohonana taona {new Date(deces[0].fahaDate).getFullYear()}, voatahiry ao amin'ny Kaominina Ambonivohitra Antsirabe ity soratra manambara izao :
              </p>
              <p className="ml-[1em] -indent-[1em] mb-2 text-justify">
                - Nodimandry tamin'ny {deces[0].fahaDate} tamin'ny {deces[0].declarationTime} tao amin'ny {deces[0].decedentResidence}, Andriamatoa/Ramatoa {deces[0].decedentName}, {deces[0].decedentGender}, {deces[0].decedentJob}, teraka tamin'ny {deces[0].decedentBirthDate} tao {deces[0].decedentBirthplace}. Zanak'i {deces[0].fatherName} sy {deces[0].motherName}.
              </p>
              <p className="text-center my-10">
                ------------------------------ MANARAKA NY SONIA ------------------------------
              </p>
              <p className="text-center font-bold mt-5 mb-8">SORATRA AN-TSISINY : TSY MISY</p>
              <p className="ml-[1em] -indent-[1em] mb-2 text-justify">
                - Nosoratana androany {deces[0].declarationDate} tamin'ny {deces[0].declarationTime}, araka ny fanambarana nataon'i {deces[0].declarerName}, {deces[0].declarerJob}, teraka tamin'ny {deces[0].declarerBirthDate} tao {deces[0].declarerBirthplace}, monina ao {deces[0].declarerResidence}. Ary miara-manao sonia aminay, RAKOTOSON Rolland, Mpiandraikitra ny sora-piankohonana ao amin'ny Kaominina Antsirabe Renivohitra, rehefa novakiana taminy ity soratra ity.
              </p>
            </div>
          </div>

          <div className="mt-[50px] text-center">
            <p>- Kopia nadika manontolo tamin'ny boky androany {deces[0].currentDate}</p>
            <p className="font-bold mt-5">NY MPIANDRAIKITRA NY SORA-PIANKOHONANA</p>
          </div>
        </div>
      )}

      {/* Modal Formulaire */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
          onClick={e => {
            if (e.target === e.currentTarget) {
              setShowModal(false);
            }
          }}
        >
          <div className="bg-white rounded-lg p-6 w-full max-w-5xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
            <h3 className="text-lg font-semibold mb-4">Formulaire d'Acte de Décès</h3>
            <form className="grid grid-cols-3 gap-4 text-sm" onSubmit={handleSubmit}>
              {/* Fizarana 1 */}
              <div className="col-span-3 grid grid-cols-3 gap-4">
                <div>
                  <label htmlFor="fahaNum" className="block font-semibold mb-1">Faha N°:</label>
                  <input
                    type="text"
                    id="fahaNum"
                    name="fahaNum"
                    value={formData.fahaNum}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="fahaDate" className="block font-semibold mb-1">Daty Faha:</label>
                  <input
                    type="date"
                    id="fahaDate"
                    name="fahaDate"
                    value={formData.fahaDate}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="soraPahatetesanaDate" className="block font-semibold mb-1">Daty Sora-pahatetesana:</label>
                  <input
                    type="date"
                    id="soraPahatetesanaDate"
                    name="soraPahatetesanaDate"
                    value={formData.soraPahatetesanaDate}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              {/* Fizarana 2: Fampahalalana momba ny Nodimandry */}
              <h2 className="col-span-3 text-xl font-semibold text-gray-700 border-b pb-2 mt-4">
                Fampahalalana momba ny Nodimandry
              </h2>
              <div className="col-span-3 grid grid-cols-2 gap-4 mt-4">
                {[
                  { id: 'decedentName', label: "Anarana sy Fanampin'anarana", type: 'text' },
                  { id: 'decedentGender', label: 'Lahy/Vavy', type: 'select', options: ['Lehilahy', 'Vavy'] },
                  { id: 'decedentJob', label: 'Asa', type: 'text' },
                  { id: 'decedentBirthplace', label: 'Toerana nahaterahana', type: 'text' },
                  { id: 'decedentBirthDate', label: 'Daty nahaterahana', type: 'date' },
                  { id: 'decedentResidence', label: 'Adiresy farany', type: 'text' },
                  { id: 'fatherName', label: "Anaran'ny Ray", type: 'text' },
                  { id: 'motherName', label: "Anaran'ny Reny", type: 'text' },
                ].map(({ id, label, type, options }) => (
                  <div key={id}>
                    <label htmlFor={id} className="block font-semibold mb-1">{label}:</label>
                    {type === 'select' ? (
                      <select
                        id={id}
                        name={id}
                        value={formData[id]}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      >
                        <option value="">Misafidy...</option>
                        {options.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={type}
                        id={id}
                        name={id}
                        value={formData[id]}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Fizarana 3: Fampahalalana momba ny Mpampahafantatra */}
              <h2 className="col-span-3 text-xl font-semibold text-gray-700 border-b pb-2 mt-4">
                Fampahalalana momba ny Mpampahafantatra
              </h2>
              <div className="col-span-3 grid grid-cols-2 gap-4 mt-4">
                {[
                  { id: 'declarationDate', label: "Daty nanambarana", type: 'date' },
                  { id: 'declarationTime', label: "Ora nanambarana", type: 'time' },
                  { id: 'declarerName', label: "Anarana sy Fanampin'anarana", type: 'text' },
                  { id: 'declarerJob', label: "Asa", type: 'text' },
                  { id: 'declarerBirthplace', label: "Toerana nahaterahana", type: 'text' },
                  { id: 'declarerBirthDate', label: "Daty nahaterahana", type: 'date' },
                  { id: 'declarerResidence', label: "Adiresy", type: 'text' },
                ].map(({ id, label, type }) => (
                  <div key={id}>
                    <label htmlFor={id} className="block font-semibold mb-1">{label}:</label>
                    <input
                      type={type}
                      id={id}
                      name={id}
                      value={formData[id]}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                ))}
              </div>

              <div className="col-span-3 flex justify-end mt-6 gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-400 rounded hover:bg-gray-100"
                >
                  Fanafoanana
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Mandefa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DecesPage;
