"use strict";

import {getData} from "/composant/fonction/page.js";

const lesFichiers = getData("lesFichiers");
const lesLignes = document.getElementById("lesLignes");
const template = document.getElementById("tplLigneDocument");

function afficherClassements(fichiers) {
    const fragment = document.createDocumentFragment();

    if (fichiers.length === 0) {
        const ligne = document.createElement("tr");
        const cellule = document.createElement("td");
        cellule.colSpan = 3;
        cellule.textContent = "Aucun classement 4 Saisons disponible.";
        ligne.appendChild(cellule);
        fragment.appendChild(ligne);
    }

    for (const nomFichier of fichiers) {
        const ligne = template.content.firstElementChild.cloneNode(true);
        const date = extraireDate(nomFichier);
        const nom = extraireNom(nomFichier);
        const lien = ligne.querySelector(".lien-document");

        ligne.querySelector(".col-nom").textContent = nom;
        ligne.querySelector(".col-date").textContent = date ? formaterDate(date) : "À renseigner";
        lien.textContent = nomFichier;
        lien.href = `/data/classement/${encodeURIComponent(nomFichier)}`;

        fragment.appendChild(ligne);
    }

    lesLignes.replaceChildren(fragment);
}

function extraireDate(nomFichier) {
    const correspondance = nomFichier.match(/^(\d{4}-\d{2}-\d{2})[_ -]+/);
    return correspondance ? correspondance[1] : "";
}

function extraireNom(nomFichier) {
    return nomFichier
        .replace(/^\d{4}-\d{2}-\d{2}[_ -]+/, "")
        .replace(/\.pdf$/i, "");
}

function formaterDate(date) {
    return date.split("-").reverse().join("/");
}

afficherClassements(lesFichiers);