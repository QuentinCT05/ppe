"use strict";

// -----------------------------------------------------------------------------------
// Import des fonctions nécessaires
// -----------------------------------------------------------------------------------

import {getData} from "/composant/fonction/page.js";
import {initialiserToutesLesCartes} from "/composant/fonction/openclose.js";

// -----------------------------------------------------------------------------------
// Déclaration des variables globales
// -----------------------------------------------------------------------------------

// récupération des données transmises à l'interface
const laProchaineEpreuve = getData("laProchaineEpreuve");
const derniersClassements = getData("derniersClassements");


// Récupération des éléments de l'interface

// -----------------------------------------------------------------------------------
// Procédures évènementielles
// -----------------------------------------------------------------------------------


// -----------------------------------------------------------------------------------
// Programme principal
// -----------------------------------------------------------------------------------

// affichage de la prochaine épreuve
// Convertit la chaîne ou le timestamp en objet Date
const dateObj = new Date(laProchaineEpreuve.date);

// Option 1 : Format long complet avec le jour de la semaine (ex: "dimanche 12 octobre 2026")
const dateFormatee = dateObj.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
});

// Injection dans l'élément HTML
document.getElementById("dateEpreuve").innerText = dateFormatee;

const sectionDernierClassement = document.getElementById("sectionDernierClassement");
if (derniersClassements.length > 0) {
    const liste = document.getElementById("listeDerniersClassements");
    for (const classement of derniersClassements) {
        const dateClassement = new Date(`${classement.date}T00:00:00`);
        const dateClassementFormatee = dateClassement.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
        const lien = document.createElement('a');
        lien.className = 'home-link-list__item';
        lien.href = classement.url;
        lien.textContent = `${classement.titre} — ${dateClassementFormatee}`;
        lien.target = '_blank';
        lien.rel = 'noopener';
        liste.appendChild(lien);
    }
    sectionDernierClassement.hidden = false;
}



initialiserToutesLesCartes();






