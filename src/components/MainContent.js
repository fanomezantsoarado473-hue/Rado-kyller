// src/pages/DecesPage.js
import React, { useState } from "react";
import { saveAs } from "file-saver";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
} from "docx";

const DecesPage = () => {
  const [formData, setFormData] = useState({
    faha: "D03120250000160",
    dateLettre: "2025-04-02",
    nom: "",
    prenom: "",
    datyFahafatesana: "",
    toeranaFahafatesana: "",
    sexe: "",
    asa: "",
    datyTeraka: "",
    toeramMonina: "",
    ray: "",
    reny: "",
    vadin: "",
    datySoniana: "",
    soniaAnarana: "",
  });

  const [lettres, setLettres] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLettres((prev) => [...prev, formData]);
    setFormData((prev) => ({
      ...prev,
      nom: "",
      prenom: "",
      datyFahafatesana: "",
      toeranaFahafatesana: "",
      sexe: "",
      asa: "",
      datyTeraka: "",
      toeramMonina: "",
      ray: "",
      reny: "",
      vadin: "",
      datySoniana: "",
      soniaAnarana: "",
    }));
  };

  const formatDateFR = (dateStr) =>
    dateStr ? new Date(dateStr).toLocaleDateString("fr-FR") : "__________";

  const exportWord = (lettre) => {
    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: "COMMUNE URBAINE",
                  bold: true,
                  size: 24,
                  font: "Times New Roman",
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { after: 200 },
            }),
            new Paragraph({
              text: "ANTSIRABE",
              bold: true,
              size: 36,
              font: "Times New Roman",
              alignment: AlignmentType.CENTER,
              spacing: { after: 200 },
            }),
            new Paragraph({
              text: "SERVICE ETAT CIVIL",
              italics: true,
              font: "Times New Roman",
              alignment: AlignmentType.CENTER,
              spacing: { after: 400 },
            }),

            new Paragraph({ text: "" }),

            new Paragraph(`JM`),
            new Paragraph(`Faha : ${lettre.faha}`),
            new Paragraph(formatDateFR(lettre.dateLettre)),
            new Paragraph(""),
            new Paragraph("Sora-pahafatesana:"),
            new Paragraph(`${lettre.nom} ${lettre.prenom}`),
            new Paragraph(formatDateFR(lettre.datyFahafatesana)),
            new Paragraph(""),
            new Paragraph("KOPIAN'NY SORA-PIANKOHONANA"),
            new Paragraph(
              "----- Nalaina tamin'ny bokim-piankohonana taona 2025, voatafiry ao amin'ny Kaominina Ambonivohitra Antsirabe izany soratra manaraka izao..."
            ),
            new Paragraph(""),
            new Paragraph(
              `Tamin'ny fotoana voatondro no maty tao ${lettre.toeranaFahafatesana}, Kaominina Ambonivohitra Antsirabe,`
            ),
            new Paragraph(
              `${lettre.nom} ${lettre.prenom}, ${lettre.sexe}, ${
                lettre.asa || "tsy voafaritra"
              }, teraka tamin'ny ${formatDateFR(
                lettre.datyTeraka
              )}, monina ao ${lettre.toeramMonina || "tsy voafaritra"}, zanak'i ${
                lettre.ray || "__________"
              }, sy ${lettre.reny || "__________"}, vady ${lettre.vadin || "tsy misy"}.`
            ),
            new Paragraph(""),
            new Paragraph(
              `----- Nosoratana androany ${formatDateFR(
                lettre.datySoniana
              )} ny roa arivo, araka ny fanambaran'ny rattoan'i ${
                lettre.soniaAnarana || "__________"
              }, Agent DATA, izay miara-manao sonia aminay, RAKOTOSON Rolland, Mpiandraikitra ny sora-piankohonana ao amin'ny Kaominina Antsirabe Renivohitra.`
            ),
            new Paragraph(""),
            new Paragraph("------------ MANARAKA NY SONIA ------------"),
            new Paragraph(""),
            new Paragraph("SORATRA AN-TSISINY:          TSY MISY"),
            new Paragraph(""),
            new Paragraph(
              "--- Kopia nadika manontolo tamin'ny boky androany 24 JIONA 2025"
            ),
            new Paragraph(""),
            new Paragraph("NY MPIANDRAIKITRA NY SORA-PIANKOHONANA"),
          ],
        },
      ],
    });

    Packer.toBlob(doc).then((blob) => {
      saveAs(blob, `SoraPahafatesana_${lettre.nom}_${lettre.faha}.docx`);
    });
  };

  return (
    <div
      style={{
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
        padding: "40px 20px",
        fontFamily: "'Times New Roman', serif",
      }}
    >
      <div
        style={{
          maxWidth: 900,
          margin: "auto",
          backgroundColor: "#fff",
          borderRadius: 8,
          padding: 30,
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: 20 }}>
          Fenoina ny angona sora-pahafatesana
        </h2>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 15,
            marginBottom: 40,
          }}
        >
          <label>
            Faha:
            <input
              type="text"
              name="faha"
              value={formData.faha}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            />
          </label>

          <label>
            Daty taratasy:
            <input
              type="date"
              name="dateLettre"
              value={formData.dateLettre}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            />
          </label>

          <label>
            Anarana:
            <input
              type="text"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            />
          </label>

          <label>
            Fanampinan'anarana:
            <input
              type="text"
              name="prenom"
              value={formData.prenom}
              onChange={handleChange}
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            />
          </label>

          <label>
            Daty fahafatesana:
            <input
              type="date"
              name="datyFahafatesana"
              value={formData.datyFahafatesana}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            />
          </label>

          <label>
            Toerana nahafatesana:
            <input
              type="text"
              name="toeranaFahafatesana"
              value={formData.toeranaFahafatesana}
              onChange={handleChange}
              placeholder="Ohatra: CHRR Antsanitiantsena"
              required
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            />
          </label>

          <label>
            Lahy/Vavy:
            <select
              name="sexe"
              value={formData.sexe}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            >
              <option value="">-- Misafidiana --</option>
              <option value="Lehilahy">Lehilahy</option>
              <option value="Vehivavy">Vehivavy</option>
            </select>
          </label>

          <label>
            Asa:
            <input
              type="text"
              name="asa"
              value={formData.asa}
              onChange={handleChange}
              placeholder="Ohatra: Mpandraharaha"
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            />
          </label>

          <label>
            Daty Teraka:
            <input
              type="date"
              name="datyTeraka"
              value={formData.datyTeraka}
              onChange={handleChange}
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            />
          </label>

          <label>
            Toeram-monina:
            <input
              type="text"
              name="toeramMonina"
              value={formData.toeramMonina}
              onChange={handleChange}
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            />
          </label>

          <label>
            Anaran-dRay:
            <input
              type="text"
              name="ray"
              value={formData.ray}
              onChange={handleChange}
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            />
          </label>

          <label>
            Anaran-dReniny:
            <input
              type="text"
              name="reny"
              value={formData.reny}
              onChange={handleChange}
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            />
          </label>

          <label>
            Anaran'ny vady:
            <input
              type="text"
              name="vadin"
              value={formData.vadin}
              onChange={handleChange}
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            />
          </label>

          <label>
            Daty soniana:
            <input
              type="date"
              name="datySoniana"
              value={formData.datySoniana}
              onChange={handleChange}
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            />
          </label>

          <label>
            Anaran'ny mpiara-manao sonia:
            <input
              type="text"
              name="soniaAnarana"
              value={formData.soniaAnarana}
              onChange={handleChange}
              style={{ width: "100%", padding: 6, fontSize: 16 }}
            />
          </label>

          <div style={{ gridColumn: "1 / -1", textAlign: "center" }}>
            <button
              type="submit"
              style={{
                padding: "12px 30px",
                backgroundColor: "#1e40af",
                color: "white",
                fontWeight: "bold",
                fontSize: 16,
                borderRadius: 6,
                border: "none",
                cursor: "pointer",
                fontFamily: "'Times New Roman', serif",
              }}
            >
              Alefa
            </button>
          </div>
        </form>

        {lettres.length > 0 && (
          <>
            <h3 style={{ textAlign: "center", marginBottom: 10 }}>
              Historique des Sora-pahafatesana
            </h3>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontFamily: "'Times New Roman', serif",
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      border: "1px solid #ccc",
                      padding: 8,
                      backgroundColor: "#f0f0f0",
                    }}
                  >
                    Faha
                  </th>
                  <th
                    style={{
                      border: "1px solid #ccc",
                      padding: 8,
                      backgroundColor: "#f0f0f0",
                    }}
                  >
                    Daty taratasy
                  </th>
                  <th
                    style={{
                      border: "1px solid #ccc",
                      padding: 8,
                      backgroundColor: "#f0f0f0",
                    }}
                  >
                    Anarana
                  </th>
                  <th
                    style={{
                      border: "1px solid #ccc",
                      padding: 8,
                      backgroundColor: "#f0f0f0",
                    }}
                  >
                    Daty fahafatesana
                  </th>
                  <th
                    style={{
                      border: "1px solid #ccc",
                      padding: 8,
                      backgroundColor: "#f0f0f0",
                    }}
                  >
                    Toerana nahafatesana
                  </th>
                  <th
                    style={{
                      border: "1px solid #ccc",
                      padding: 8,
                      backgroundColor: "#f0f0f0",
                    }}
                  >
                    Export Word
                  </th>
                </tr>
              </thead>
              <tbody>
                {lettres.map((lettre, i) => (
                  <tr key={i}>
                    <td
                      style={{
                        border: "1px solid #ccc",
                        padding: 8,
                        textAlign: "center",
                      }}
                    >
                      {lettre.faha}
                    </td>
                    <td
                      style={{
                        border: "1px solid #ccc",
                        padding: 8,
                        textAlign: "center",
                      }}
                    >
                      {formatDateFR(lettre.dateLettre)}
                    </td>
                    <td
                      style={{
                        border: "1px solid #ccc",
                        padding: 8,
                      }}
                    >
                      {lettre.nom} {lettre.prenom}
                    </td>
                    <td
                      style={{
                        border: "1px solid #ccc",
                        padding: 8,
                        textAlign: "center",
                      }}
                    >
                      {formatDateFR(lettre.datyFahafatesana)}
                    </td>
                    <td
                      style={{
                        border: "1px solid #ccc",
                        padding: 8,
                      }}
                    >
                      {lettre.toeranaFahafatesana}
                    </td>
                    <td
                      style={{
                        border: "1px solid #ccc",
                        padding: 8,
                        textAlign: "center",
                      }}
                    >
                      <button
                        onClick={() => exportWord(lettre)}
                        style={{
                          padding: "6px 12px",
                          backgroundColor: "#2563eb",
                          color: "white",
                          border: "none",
                          borderRadius: 4,
                          cursor: "pointer",
                          fontFamily: "'Times New Roman', serif",
                        }}
                      >
                        Export
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
};

export default DecesPage;
