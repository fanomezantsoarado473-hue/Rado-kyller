import React, { forwardRef, useImperativeHandle, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const ActeNaissancePDF = forwardRef(({ naissance }, ref) => {
  const pdfRef = useRef();
  useImperativeHandle(ref, () => ({
    print: () => {
      import("html2canvas").then((html2canvas) => {
        import("jspdf").then(({ default: jsPDF }) => {
          html2canvas.default(pdfRef.current, { scale: 2 }).then((canvas) => {
            const imgData = canvas.toDataURL("image/png");
            const pdf = new jsPDF("p", "mm", "a4");
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
            pdf.save(`${naissance.nom_enfant}_${naissance.prenom_enfant}.pdf`);
          });
        });
      });
    },
  }));

  const moisMalgache = [
    "Janoary", "Febroary", "Martsa", "Aprily", "Mey", "Jiona",
    "Jolay", "Aogositra", "Septambra", "Oktobra", "Novambra", "Desambra"
  ];

  const dateAujourdhui = new Date();
  const jour = dateAujourdhui.getDate();
  const mois = moisMalgache[dateAujourdhui.getMonth()];
  const annee = dateAujourdhui.getFullYear();
  const dateTexte = `androany ${jour} ${mois} taona ${annee}`;

  return (
    <div >
      <div
        ref={pdfRef}
        className="font-[Times_New_Roman] text-[11pt] leading-[1.5] w-[21cm] p-[2cm] box-border bg-white"
      >
        {/* Même structure HTML ici avec remplacement par naissance.xxx */}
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
            <p className="mb-[2px]">Faha : {naissance.numero}</p>
            <p className="mb-[2px]">{dateTexte}</p>
            <p className="mb-[2px]">Sora-pahaterahana :</p>
            <p className="font-bold mb-[2px]">
              {naissance.nom_enfant} {naissance.prenom_enfant}
            </p>
            <p className="mb-[2px]">{naissance.sexe}</p>
            <p className="mb-[2px]">{naissance.date_naissance}</p>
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
              - Tamin'ny {naissance.date_naissance} tamin'ny{" "}
              {naissance.heure_naissance} no teraka tao amin'ny{" "}
              {naissance.lieu_naissance}, {naissance.nom_enfant}{" "}
              {naissance.prenom_enfant}, {naissance.sexe}, zanakan'ny teraka
              tamin’i {naissance.nom_pere} {naissance.prenom_pere} (
              {naissance.date_pere}) sy {naissance.nom_mere}{" "}
              {naissance.prenom_mere} ({naissance.date_mere}).
            </p>
            <p className="text-center my-10">
              ------------------------------ MANARAKA NY SONIA
              ------------------------------
            </p>
            <p className="text-center font-bold mt-5 mb-8">
              SORATRA AN-TSISINY : TSY MISY
            </p>
            <p className="ml-[1em] -indent-[1em] mb-2 text-justify">
              - Nosoratana {dateTexte}, tamin'ny valo ora sy telopolo minitra
              maraina, araka ny fanambarana nataon'i {naissance.nom_enfant}{" "}
              {naissance.prenom_enfant} na solotenany. Ary miara-manao sonia
              aminay, RAKOTOSON Rolland, Mpiandraikitra ny sora-piankohonana ao
              amin'ny Kaominina Antsirabe Renivohitra, rehefa novakiana taminy
              ity soratra ity.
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
  );
});

export default ActeNaissancePDF;
