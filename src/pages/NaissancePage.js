import React, { useState, useEffect, useRef } from "react";
import {
  XMarkIcon,
  PlusIcon,
  PencilIcon,
  PrinterIcon,
} from "@heroicons/react/24/outline";
import { saveAs } from "file-saver";
import { Document, Packer, Paragraph, TextRun } from "docx";
import ActeNaissancePDF from "../components/impression/ActeNaissancePDF";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const NaissancePage = ({ naissances, setNaissances }) => {
  const [showModal, setShowModal] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [formData, setFormData] = useState({
    idNaissance: null,
    dateNaissance: "",
    heureNaissance: "",
    lieuNaissance: "",
    sexe: "",
    nomEnfant: "",
    prenomEnfant: "",
    nomPere: "",
    prenomPere: "",
    datePere: "",
    nomMere: "",
    prenomMere: "",
    dateMere: "",
    temoins: "",
    reconnaissance: "",
  });
  const [naissanceSelected, setNaissanceSelected] = useState(null);

  // ----------- IMPRESIION -------------------

  const pdfRef = useRef();

  useEffect(() => {
    if (naissanceSelected) {
      printPDF();
    }
  }, [naissanceSelected]);

  const printPDF = () => {
    const input = pdfRef.current;
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(
        `${naissanceSelected.nom_enfant}_${naissanceSelected.prenom_enfant}.pdf`
      );
    });
  };

  const moisMalgache = [
    "Janoary",
    "Febroary",
    "Martsa",
    "Aprily",
    "Mey",
    "Jiona",
    "Jolay",
    "Aogositra",
    "Septambra",
    "Oktobra",
    "Novambra",
    "Desambra",
  ];

  const dateAujourdhui = new Date();
  const jour = dateAujourdhui.getDate();
  const mois = moisMalgache[dateAujourdhui.getMonth()];
  const annee = dateAujourdhui.getFullYear();

  const dateTexte = `androany ${jour} ${mois} taona ${annee}`;

  // ------------------- IMPRESSION ----------------

  useEffect(() => {
    fetch("http://localhost:8000/api/naissances/")
      .then((res) => res.json())
      .then((data) => setNaissances(data))
      .catch((error) => console.error("Erreur API:", error));
  }, [setNaissances]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = (naissance) => {
    setFormData({
      idNaissance: naissance.id,
      dateNaissance: naissance.date_naissance,
      heureNaissance: naissance.heure_naissance,
      lieuNaissance: naissance.lieu_naissance,
      sexe: naissance.sexe,
      nomEnfant: naissance.nom_enfant,
      prenomEnfant: naissance.prenom_enfant,
      nomPere: naissance.nom_pere,
      prenomPere: naissance.prenom_pere,
      datePere: naissance.date_pere,
      nomMere: naissance.nom_mere,
      prenomMere: naissance.prenom_mere,
      dateMere: naissance.date_mere,
      temoins: naissance.temoins,
      reconnaissance: naissance.reconnaissance,
    });

    setShowModal(true);
    console.log(formData);
  };
  console.log(naissances[0]);
  const closeModal = () => {
    setFormData({
      idNaissance: null,
      dateNaissance: "",
      heureNaissance: "",
      lieuNaissance: "",
      sexe: "",
      nomEnfant: "",
      prenomEnfant: "",
      nomPere: "",
      prenomPere: "",
      datePere: "",
      nomMere: "",
      prenomMere: "",
      dateMere: "",
      temoins: "",
      reconnaissance: "",
    });

    setShowModal(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.idNaissance) {
      // Edition
    } else {
      const numero = `N-2025-${String(naissances.length + 1).padStart(3, "0")}`;

      const nouveau = {
        date_naissance: formData.dateNaissance,
        heure_naissance: formData.heureNaissance,
        lieu_naissance: formData.lieuNaissance,
        sexe: formData.sexe,
        nom_enfant: formData.nomEnfant,
        prenom_enfant: formData.prenomEnfant,
        nom_pere: formData.nomPere,
        prenom_pere: formData.prenomPere,
        date_pere: formData.datePere,
        nom_mere: formData.nomMere,
        prenom_mere: formData.prenomMere,
        date_mere: formData.dateMere,
        temoins: formData.temoins,
        reconnaissance: formData.reconnaissance,
        numero: numero,
      };

      console.log("DATA ALEFA API:", JSON.stringify(nouveau));

      fetch("http://localhost:8000/api/naissances/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(nouveau),
      })
        .then((res) => {
          if (!res.ok) {
            throw new Error("Erreur lors de l'enregistrement");
          }
          return res.json();
        })
        .then((data) => {
          alert(data.message); // ✅ Mampiseho message avy amin’ny backend
          setNaissances([data.data, ...naissances]); // ✅ data.data = naissance vaovao
          setFormData({
            dateNaissance: "",
            heureNaissance: "",
            lieuNaissance: "",
            sexe: "",
            nomEnfant: "",
            prenomEnfant: "",
            nomPere: "",
            prenomPere: "",
            datePere: "",
            nomMere: "",
            prenomMere: "",
            dateMere: "",
            temoins: "",
            reconnaissance: "",
          });
          setShowModal(false);
        })
        .catch((err) => {
          console.error("Erreur API :", err);
        });
    }
  };

  const handleDelete = () => {
    console.log("Supprimer");
  };

  const exportToWord = () => {
    const doc = new Document({
      sections: [
        {
          children: naissances.map(
            (n) =>
              new Paragraph({
                children: [
                  new TextRun({
                    text: `Nom: ${n.nom_enfant} ${n.prenom_enfant}`,
                    bold: true,
                  }),
                  new TextRun(
                    `\nNé le: ${n.date_naissance} à ${n.heure_naissance} à ${n.lieu_naissance}`
                  ),
                  new TextRun(`\nSexe: ${n.sexe}`),
                  new TextRun(
                    `\nPère: ${n.nom_pere} ${n.prenom_pere} (${n.date_pere})`
                  ),
                  new TextRun(
                    `\nMère: ${n.nom_mere} ${n.prenom_mere} (${n.date_mere})`
                  ),
                  new TextRun(`\nTémoins: ${n.temoins}`),
                  new TextRun(`\nReconnaissance: ${n.reconnaissance}`),
                  new TextRun(`\nNuméro Enregistrement: ${n.numero}\n\n`),
                ],
              })
          ),
        },
      ],
    });

    Packer.toBlob(doc).then((blob) => {
      saveAs(blob, "actes_naissance.docx");
    });
  };

  return (
    <div className="p-4 text-sm">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-semibold">
            Reconnaissance à la Naissance
          </h2>
          <p className="text-gray-500">
            {naissances.length} acte(s) enregistré(s)
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={exportToWord}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Exporter Word
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            <PlusIcon className="h-4 w-4" /> Nouveau
          </button>
        </div>
      </div>

      <div className="bg-white rounded shadow overflow-auto max-h-[350px]">
        <table className="w-full text-left text-xs">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-2">Nom</th>
              <th className="p-2">Date & Lieu</th>
              <th className="p-2">Parents</th>
              <th className="p-2">N°</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {naissances.map((n, i) => (
              <tr key={i} className="border-t hover:bg-gray-50">
                <td className="p-2 font-medium">
                  {n.nom_enfant} {n.prenom_enfant}
                </td>
                <td className="p-2">
                  {n.date_naissance} à {n.lieu_naissance}
                </td>
                <td className="p-2">
                  P: {n.nom_pere} / M: {n.nom_mere}
                </td>
                <td className="p-2">{n.numero}</td>
                <td className="p-2">
                  <button
                    onClick={() => setNaissanceSelected(n)}
                    title="Imprimer"
                    className="text-gray-500 hover:text-gray-800"
                  >
                    <PrinterIcon className="h-5 w-5 mx-2" />
                  </button>
                  <button
                    onClick={() => handleEdit(n)}
                    title="Modifier"
                    className="text-gray-500 hover:text-gray-800"
                  >
                    <PencilIcon className="h-5 w-5 mx-2" />
                  </button>
                  <button
                    onClick={() => {
                      setFormData({
                        idNaissance: n.id,
                      });
                      setIsDelete(true);
                    }}
                    title="Supprimer"
                    className="text-gray-500 hover:text-gray-800"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {naissanceSelected && (
        <div className="">
          <div
            ref={pdfRef}
            className="font-[Times_New_Roman] text-[11pt] leading-[1.5] w-[21cm] mx-auto p-[2cm] box-border relative mt-8 bg-white shadow"
          >
            <div className="text-center mb-5">
              <p className="font-bold">REPOBLIKAN'I MADAGASIKARA</p>
              <p>Fitiavana - Tanindrazana - Fandrosoana</p>
            </div>
            <h1 className="text-center text-[14pt] mt-[30px] mb-[40px]">
              KOPIAN'NY SORA-PIANKOHONANA
            </h1>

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
                <p className="mb-[2px]">Faha : {naissanceSelected.numero}</p>
                <p className="mb-[2px]">{dateTexte}</p>
                <p className="mb-[2px]">Sora-pahaterahana :</p>
                <p className="font-bold mb-[2px]">
                  {naissanceSelected.nom_enfant}{" "}
                  {naissanceSelected.prenom_enfant}
                </p>
                <p className="mb-[2px]">{naissanceSelected.sexe}</p>
                <p className="mb-[2px]">{naissanceSelected.date_naissance}</p>
                <div className="mt-8">
                  <p>TSY ASIANA SISINY</p>
                  <p>Art-416/CGET</p>
                </div>
              </div>

              <div className="w-[65%]">
                <p className="ml-[1em] -indent-[1em] mb-2 text-justify">
                  - Nalaina tao amin'ny Bokim-piankohonana taona 2025, voatahiry
                  ao amin'ny Kaominina Ambonivohitra Antsirabe ity soratra
                  manambara izao :
                </p>
                <p className="ml-[1em] -indent-[1em] mb-2 text-justify">
                  - Tamin'ny {naissanceSelected.date_naissance} tamin'ny{" "}
                  {naissanceSelected.heure_naissance} no teraka tao amin'ny{" "}
                  {naissanceSelected.lieu_naissance},{" "}
                  {naissanceSelected.nom_enfant}{" "}
                  {naissanceSelected.prenom_enfant}, {naissanceSelected.sexe},
                  zanakan'ny teraka tamin’i {naissanceSelected.nom_pere}{" "}
                  {naissanceSelected.prenom_pere} ({naissanceSelected.date_pere}
                  ) sy {naissanceSelected.nom_mere}{" "}
                  {naissanceSelected.prenom_mere} ({naissanceSelected.date_mere}
                  ).
                </p>
                <p className="text-center my-10">
                  ------------------------------ MANARAKA NY SONIA
                  ------------------------------
                </p>
                <p className="text-center font-bold mt-5 mb-8">
                  SORATRA AN-TSISINY : TSY MISY
                </p>
                <p className="ml-[1em] -indent-[1em] mb-2 text-justify">
                  - Nosoratana {dateTexte}, tamin'ny valo ora sy telopolo
                  minitra maraina, araka ny fanambarana nataon'i{" "}
                  {naissanceSelected.nom_enfant}{" "}
                  {naissanceSelected.prenom_enfant} na solotenany. Ary
                  miara-manao sonia aminay, RAKOTOSON Rolland, Mpiandraikitra ny
                  sora-piankohonana ao amin'ny Kaominina Antsirabe Renivohitra,
                  rehefa novakiana taminy ity soratra ity.
                </p>
              </div>
            </div>

            <div className="mt-[50px] text-center">
              <p>- Kopia nadika manontolo tamin'ny boky {dateTexte}</p>
              <p className="font-bold mt-5">
                NY MPIANDRAIKITRA NY SORA-PIANKOHONANA
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Certificat */}
      {/* {naissances.length > 0 && (
        <div className="font-[Times_New_Roman] text-[11pt] leading-[1.5] w-[21cm] mx-auto p-[2cm] box-border relative mt-8 bg-white shadow">
          <div className="text-center mb-5">
            <p className="font-bold">REPOBLIKAN'I MADAGASIKARA</p>
            <p>Fitiavana - Tanindrazana - Fandrosoana</p>
          </div>
          <h1 className="text-center text-[14pt] mt-[30px] mb-[40px]">
            KOPIAN'NY SORA-PIANKOHONANA
          </h1>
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
              <p className="mb-[2px]">Faha : {naissances[0].numero}</p>
              <p className="mb-[2px]">02 Aprily 2025</p>
              <p className="mb-[2px]">Sora-pahaterahana :</p>
              <p className="font-bold mb-[2px]">
                {naissances[0].nom_enfant} {naissances[0].prenom_enfant}
              </p>
              <p className="mb-[2px]">{naissances[0].sexe}</p>
              <p className="mb-[2px]">{naissances[0].date_naissance}</p>
              <div className="mt-8">
                <p>TSY ASIANA SISINY</p>
                <p>Art-416/CGET</p>
              </div>
            </div>

            <div className="w-[65%]">
              <p className="ml-[1em] -indent-[1em] mb-2 text-justify">
                - Nalaina tao amin'ny Bokim-piankohonana taona 2025, voatahiry
                ao amin'ny Kaominina Ambonivohitra Antsirabe ity soratra
                manambara izao :
              </p>
              <p className="ml-[1em] -indent-[1em] mb-2 text-justify">
                - Tamin'ny {naissances[0].date_naissance} tamin'ny{" "}
                {naissances[0].heure_naissance} no teraka tao amin'ny{" "}
                {naissances[0].lieu_naissance}, {naissances[0].nom_enfant}{" "}
                {naissances[0].prenom_enfant}, {naissances[0].sexe},zanakan'ny
                teraka tamin’i {naissances[0].nom_pere}{" "}
                {naissances[0].prenom_pere}, ({naissances[0].date_pere}) sy{" "}
                {naissances[0].nom_mere} {naissances[0].prenom_mere}, (
                {naissances[0].date_mere}).
              </p>
              <p className="text-center my-10">
                ------------------------------ MANARAKA NY SONIA
                ------------------------------
              </p>
              <p className="text-center font-bold mt-5 mb-8">
                SORATRA AN-TSISINY : TSY MISY
              </p>
              <p className="ml-[1em] -indent-[1em] mb-2 text-justify">
                - Nosoratana androany roa Aprily taona roa arivo sy roapolo,
                tamin'ny valo ora sy telopolo minitra maraina, araka ny
                fanambarana nataon'i {naissances[0].nom_enfant}{" "}
                {naissances[0].prenom_enfant} na solotenany. Ary miara-manao
                sonia aminay, RAKOTOSON Rolland, Mpiandraikitra ny
                sora-piankohonana ao amin'ny Kaominina Antsirabe Renivohitra,
                rehefa novakiana taminy ity soratra ity.
              </p>
            </div>
          </div>
          <div className="mt-[50px] text-center">
            <p>- Kopia nadika manontolo tamin'ny boky androany 24 Jiona 2025</p>
            <p className="font-bold mt-5">
              NY MPIANDRAIKITRA NY SORA-PIANKOHONANA
            </p>
          </div>
        </div>
      )} */}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-5xl relative">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
            <h3 className="text-lg font-semibold mb-4">
              {formData.idNaissance
                ? "Modification formulaire"
                : "Formulaire de Naissance"}
            </h3>
            <form
              className="grid grid-cols-3 gap-4 text-sm"
              onSubmit={handleSubmit}
            >
              <input
                name="dateNaissance"
                onChange={handleChange}
                value={formData.dateNaissance}
                type="date"
                className="border p-2 rounded"
                required
              />
              <input
                name="heureNaissance"
                onChange={handleChange}
                value={formData.heureNaissance}
                type="time"
                className="border p-2 rounded"
              />
              <input
                name="lieuNaissance"
                onChange={handleChange}
                value={formData.lieuNaissance}
                type="text"
                placeholder="Lieu"
                className="border p-2 rounded"
              />
              <select
                name="sexe"
                onChange={handleChange}
                value={formData.sexe}
                className="border p-2 rounded"
                required
              >
                <option value="">Sexe</option>
                <option value="Fille">lehilahy</option>
                <option value="Garçon">vehivavy</option>
              </select>
              <input
                name="nomEnfant"
                onChange={handleChange}
                value={formData.nomEnfant}
                type="text"
                placeholder="Nom enfant"
                className="border p-2 rounded"
                required
              />
              <input
                name="prenomEnfant"
                onChange={handleChange}
                value={formData.prenomEnfant}
                type="text"
                placeholder="Prénom enfant"
                className="border p-2 rounded"
                required
              />
              <input
                name="nomPere"
                onChange={handleChange}
                value={formData.nomPere}
                type="text"
                placeholder="Nom père"
                className="border p-2 rounded"
                required
              />
              <input
                name="prenomPere"
                onChange={handleChange}
                value={formData.prenomPere}
                type="text"
                placeholder="Prénom père"
                className="border p-2 rounded"
                required
              />
              <input
                name="datePere"
                onChange={handleChange}
                value={formData.datePere}
                type="date"
                className="border p-2 rounded"
                required
              />
              <input
                name="nomMere"
                onChange={handleChange}
                value={formData.nomMere}
                type="text"
                placeholder="Nom mère"
                className="border p-2 rounded"
                required
              />
              <input
                name="prenomMere"
                onChange={handleChange}
                value={formData.prenomMere}
                type="text"
                placeholder="Prénom mère"
                className="border p-2 rounded"
                required
              />
              <input
                name="dateMere"
                onChange={handleChange}
                value={formData.dateMere}
                type="date"
                className="border p-2 rounded"
                required
              />
              <textarea
                name="temoins"
                onChange={handleChange}
                value={formData.temoins}
                className="col-span-3 border p-2 rounded"
                rows={2}
                placeholder="Témoins"
              />
              <textarea
                name="reconnaissance"
                onChange={handleChange}
                value={formData.reconnaissance}
                className="col-span-3 border p-2 rounded"
                rows={2}
                placeholder="Reconnaissance"
              />
              <div className="col-span-3 flex justify-end gap-4 mt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-5xl relative">
            <button
              onClick={() => {
                setFormData({
                  idNaissance: null,
                });
                setIsDelete(false);
              }}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
            <h3 className="text-lg font-semibold mb-4">Confirmation</h3>
            <div>
              <h5>Voulez-vous vraiment supprimer cet acte de naissance ?</h5>
            </div>
            <div className="col-span-3 flex justify-end gap-4 mt-4">
              <button
                type="button"
                onClick={() => {
                  setFormData({
                    idNaissance: null,
                  });
                  setIsDelete(false);
                }}
                className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NaissancePage;
