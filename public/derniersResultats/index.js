"use strict";

import {getData} from "/composant/fonction/page.js";

const lesFichiers = getData("lesFichiers");
const lesLignes = document.getElementById("lesLignes");
const template = document.getElementById("tplLigneDocument");

function extraireDate(nomFichier) {
    const correspondance = nomFichier.match(/^(\d{4}-\d{2}-\d{2})[_ -]+/);
    return correspondance ? correspondance[1] : "";
}

function extraireNom(nomFichier) {
    return nomFichier
        .replace(/^\d{4}-\d{2}-\d{2}[_ -]+/, "")
        .replace(/\.pdf$/i, "");
}

function afficherClassements(fichiers) {
    const fragment = document.createDocumentFragment();
    const fichiersTries = [...fichiers].sort((a, b) => extraireDate(b).localeCompare(extraireDate(a)));

    if (fichiersTries.length === 0) {
        const ligne = document.createElement("tr");
        const cellule = document.createElement("td");
        cellule.colSpan = 3;
        cellule.textContent = "Aucun classement disponible.";
        ligne.appendChild(cellule);
        fragment.appendChild(ligne);
    }

    for (const nomFichier of fichiersTries) {
        const ligne = template.content.firstElementChild.cloneNode(true);
        const date = extraireDate(nomFichier);
        const lien = ligne.querySelector(".lien-document");

        ligne.querySelector(".col-nom").textContent = extraireNom(nomFichier);
        ligne.querySelector(".col-date").textContent = date ? date.split("-").reverse().join("/") : "À renseigner";
        lien.textContent = nomFichier;
        lien.href = `/data/classement/${encodeURIComponent(nomFichier)}`;

        fragment.appendChild(ligne);
    }

    lesLignes.replaceChildren(fragment);
}

afficherClassements(lesFichiers);