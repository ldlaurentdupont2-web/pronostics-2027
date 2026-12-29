import React, { useEffect, useState } from "react";
import { Card, COLORS } from "../components/ui";
import Classement from "./Classement";
import Groupe from "./Groupe";
import Evolution from "./Evolution";
import Badges from "./Badges";

export default function ClassementGroupe({ data, me }) {
  const [sousOnglet, setSousOnglet] = useState("classement");
  const onglets = [
    ["classement", "Classement"],
    ["recompenses", "🏅 Récompenses"],
    ["groupe", "Tendances du groupe"],
    ["evolution", "Évolution"],
  ];

  // La ligue choisie vaut pour les quatre sous-onglets : sans ça, le classement était
  // filtré mais les tendances et l'évolution mélangeaient les joueurs de toutes les ligues.
  const mesLigueIds = data.adhesions.filter((a) => a.participantId === me.id).map((a) => a.ligueId);
  const mesLigues = data.ligues.filter((l) => mesLigueIds.includes(l.id));
  const [ligueId, setLigueId] = useState(mesLigueIds[0] || "");

  // Retombe sur une ligue valable quand les données arrivent après le premier rendu,
  // ou quand le joueur vient de quitter celle qui était sélectionnée.
  const cleLigues = mesLigueIds.join(",");
  useEffect(() => {
    if (!ligueId || !mesLigueIds.includes(ligueId)) setLigueId(mesLigueIds[0] || "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cleLigues, ligueId]);

  if (mesLigues.length === 0) {
    return (
      <Card>
        <p className="text-sm" style={{ color: COLORS.paperDim }}>
          Vous n'appartenez à aucune ligue pour l'instant — rendez-vous sur l'onglet Accueil pour en rejoindre une avec un code, ou pour créer la vôtre.
        </p>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div>
        <p className="text-xs mb-1.5" style={{ color: COLORS.paperDim, fontFamily: "'IBM Plex Mono', monospace" }}>Ligue</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {mesLigues.map((l) => (
            <button
              key={l.id}
              onClick={() => setLigueId(l.id)}
              className="px-3 py-1.5 rounded-full text-xs whitespace-nowrap"
              style={{
                background: ligueId === l.id ? COLORS.gold : "transparent",
                color: ligueId === l.id ? COLORS.ink800 : COLORS.paperDim,
                border: `1px solid ${ligueId === l.id ? COLORS.gold : COLORS.ink600}`,
                fontWeight: ligueId === l.id ? 600 : 400,
              }}
            >
              {l.nom}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {onglets.map(([key, label]) => (
          <button
            key={key}
            onClick={() => setSousOnglet(key)}
            className="px-3 py-1.5 rounded-full text-xs whitespace-nowrap"
            style={{
              background: sousOnglet === key ? COLORS.gold : "transparent",
              color: sousOnglet === key ? COLORS.ink800 : COLORS.paperDim,
              border: `1px solid ${sousOnglet === key ? COLORS.gold : COLORS.ink600}`,
              fontWeight: sousOnglet === key ? 600 : 400,
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {sousOnglet === "classement" && <Classement data={data} me={me} ligueId={ligueId} onQuitterLigue={() => setLigueId("")} />}
      {sousOnglet === "recompenses" && <Badges data={data} ligueId={ligueId} />}
      {sousOnglet === "groupe" && <Groupe data={data} ligueId={ligueId} />}
      {sousOnglet === "evolution" && <Evolution data={data} ligueId={ligueId} />}
    </div>
  );
}
