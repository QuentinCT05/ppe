"use strict";

import {appelAjax} from "/composant/fonction/ajax.js";
import {effacerLesErreurs} from "/composant/fonction/formulaire.js";
import {fichierValide} from "/composant/fonction/fichier.js";
import {afficherToast, confirmer} from "/composant/fonction/afficher.js";
import {getData} from "/composant/fonction/page.js";

let lesFichiers = getData('lesFichiers');
const lesParametres = getData('lesParametres');
const repertoire = getData('repertoire');

const lesLignes = document.getElementById('lesLignes');
const boutonFichier = document.getElementById('btnFichier');
const nomFichier = document.getElementById('nomFichier');
const fichier = document.getElementById('fichier');
const dateClassement = document.getElementById('dateClassement');
const titreClassement = document.getElementById('titreClassement');
const boutonAjouter = document.getElementById('btnAjouter');
const template = document.getElementById('tplLigneDocument');

boutonFichier.onclick = () => fichier.click();

fichier.onchange = () => {
    nomFichier.textContent = fichier.files.length > 0 ? fichier.files[0].name : '';
};

boutonAjouter.onclick = ajouter;

function afficher(data) {
    const fragment = document.createDocumentFragment();

    for (const nom of data) {
        const ligne = template.content.firstElementChild.cloneNode(true);
        const lien = ligne.querySelector('.lien-document');
        const dateAffichee = ligne.querySelector('.date-affichee');
        const dateEdition = ligne.querySelector('.date-edition');
        const titreEdition = ligne.querySelector('.titre-edition');
        const boutonModifier = ligne.querySelector('.btn-modifier');
        const boutonChoisirRemplacement = ligne.querySelector('.btn-choisir-remplacement');
        const fichierRemplacement = ligne.querySelector('.input-remplacement');
        const nomRemplacement = ligne.querySelector('.nom-remplacement');
        const boutonEnregistrer = ligne.querySelector('.btn-enregistrer');
        const boutonAnnuler = ligne.querySelector('.btn-annuler');
        const boutonSupprimer = ligne.querySelector('.btn-supprimer');
        const date = extraireDate(nom);
        const titre = extraireTitre(nom);

        dateAffichee.textContent = date ? formaterDate(date) : 'À renseigner';
        dateEdition.value = date;
        titreEdition.value = titre;
        lien.textContent = titre;
        lien.href = `${repertoire}/${encodeURIComponent(nom)}`;
        lien.target = '_blank';
        lien.rel = 'noopener';
        boutonModifier.onclick = () => {
            boutonModifier.hidden = true;
            boutonChoisirRemplacement.hidden = false;
            boutonEnregistrer.hidden = false;
            boutonAnnuler.hidden = false;
            dateAffichee.hidden = true;
            dateEdition.hidden = false;
            lien.hidden = true;
            titreEdition.hidden = false;
        };
        boutonChoisirRemplacement.onclick = () => fichierRemplacement.click();
        fichierRemplacement.onchange = () => {
            nomRemplacement.textContent = fichierRemplacement.files.length > 0
                ? fichierRemplacement.files[0].name
                : '';
        };
        boutonEnregistrer.onclick = () => modifier(nom, dateEdition, titreEdition, fichierRemplacement);
        boutonAnnuler.onclick = () => afficher(lesFichiers);
        boutonSupprimer.onclick = () => confirmer(() => supprimer(nom));
        fragment.appendChild(ligne);
    }

    lesLignes.replaceChildren(fragment);
}

function ajouter() {
    effacerLesErreurs();
    const fichierSelectionne = fichier.files[0];
    const titre = titreClassement.value.trim();

    if (!titre) {
        titreClassement.setCustomValidity("Le titre de la course est obligatoire.");
        titreClassement.reportValidity();
        titreClassement.focus();
        return;
    }
    titreClassement.setCustomValidity('');
    if (!dateClassement.value) {
        dateClassement.focus();
        return;
    }

    if (!fichierValide(fichierSelectionne, lesParametres.maxSize, lesParametres.lesExtensions)) {
        return;
    }

    const donnees = new FormData();
    donnees.append('fichier', fichierSelectionne);
    donnees.append('date', dateClassement.value);
    donnees.append('titre', titre);

    appelAjax({
        url: 'ajax/ajouter.php',
        data: donnees,
        success: (data) => {
            fichier.value = '';
            nomFichier.textContent = '';
            dateClassement.value = '';
            titreClassement.value = '';
            lesFichiers = data;
            afficher(data);
            afficherToast("Le classement PDF a été ajouté.");
        }
    });
}

function modifier(nom, champDate, champTitre, champFichier) {
    effacerLesErreurs();
    const nouveauPdf = champFichier.files[0];
    const titre = champTitre.value.trim();

    if (!titre) {
        champTitre.setCustomValidity("Le titre de la course est obligatoire.");
        champTitre.reportValidity();
        champTitre.focus();
        return;
    }
    champTitre.setCustomValidity('');
    if (!champDate.value) {
        champDate.focus();
        return;
    }
    if (nouveauPdf && !fichierValide(nouveauPdf, lesParametres.maxSize, lesParametres.lesExtensions)) {
        return;
    }

    const donnees = new FormData();
    donnees.append('nomFichier', nom);
    donnees.append('date', champDate.value);
    donnees.append('titre', titre);
    if (nouveauPdf) {
        donnees.append('fichier', nouveauPdf);
    }

    appelAjax({
        url: 'ajax/modifier.php',
        data: donnees,
        success: (data) => {
            lesFichiers = data;
            afficher(data);
            afficherToast("Le classement a été mis à jour.");
        }
    });
}

function supprimer(nom) {
    effacerLesErreurs();
    appelAjax({
        url: 'ajax/supprimer.php',
        data: {nomFichier: nom},
        success: (data) => {
            lesFichiers = data;
            afficher(data);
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
