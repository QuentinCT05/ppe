"use strict";

import {appelAjax} from "/composant/fonction/ajax.js";
import {afficherToast, confirmer} from "/composant/fonction/afficher.js";
import {getData} from "/composant/fonction/page.js";

let lesFichiers = getData('lesFichiers');
const lesLignes = document.getElementById('lesLignes');
const template = document.getElementById('tplLigneDocument');

function afficher(fichiers) {
    const fragment = document.createDocumentFragment();

    if (fichiers.length === 0) {
        const ligne = document.createElement('tr');
        const cellule = document.createElement('td');
        cellule.colSpan = 3;
        cellule.textContent = 'Aucun classement à supprimer.';
        ligne.appendChild(cellule);
        fragment.appendChild(ligne);
    }

    for (const nom of fichiers) {
        const ligne = template.content.firstElementChild.cloneNode(true);
        const lien = ligne.querySelector('.lien-document');
        const boutonSupprimer = ligne.querySelector('.btn-supprimer');
        const date = extraireDate(nom);

        lien.textContent = extraireTitre(nom);
        lien.href = `/data/classement/${encodeURIComponent(nom)}`;
        ligne.querySelector('.col-date').textContent = date ? formaterDate(date) : 'À renseigner';
        boutonSupprimer.onclick = () => confirmer(
            () => supprimer(nom),
            `Supprimer le classement « ${extraireTitre(nom)} » ?`
        );
        fragment.appendChild(ligne);
    }

    lesLignes.replaceChildren(fragment);
}

function supprimer(nom) {
    appelAjax({
        url: '/backoffice/supprimer/ajax/supprimer.php',
        data: {nomFichier: nom},
        success: (data) => {
            lesFichiers = data;
            afficher(lesFichiers);
            afficherToast('Le classement a été supprimé.');
        }
    });
}

function extraireDate(nom) {
    const correspondance = nom.match(/^(\d{4}-\d{2}-\d{2})[_ -]+/);
    return correspondance ? correspondance[1] : '';
}

function extraireTitre(nom) {
    return nom.replace(/^\d{4}-\d{2}-\d{2}[_ -]+/, '').replace(/\.pdf$/i, '');
}

function formaterDate(date) {
    return date.split('-').reverse().join('/');
}

afficher(lesFichiers);
