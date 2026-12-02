<?php
declare(strict_types=1);

use ClasseTechnique\ReponseJson;
use ClasseTechnique\Requete;
use ClasseTechnique\InputFile;
use ClasseTechnique\FileManager;

// Chargement automatique des classes
require $_SERVER['DOCUMENT_ROOT'] . '/../bootstrap/bootstrap.php';

// Vérification d'un appel AJAX par la méthode POST
Requete::exigerPost();

// Récupération du fichier téléversé
$fichier = Requete::getFile('fichier');
if (!$fichier) {
    ReponseJson::envoyerErreur("Aucun fichier n'a été transmis.");
}

$date = Requete::postString('date');
$titre = trim(Requete::postString('titre'));
$dateValidee = \DateTimeImmutable::createFromFormat('!Y-m-d', $date);
if (!$dateValidee || $dateValidee->format('Y-m-d') !== $date) {
    ReponseJson::envoyerErreur("La date de la course est invalide.");
}
if (
    $titre === ''
    || $titre === '.'
    || $titre === '..'
    || mb_strlen($titre, 'UTF-8') > 100
    || strpbrk($titre, "/\\:*?\"<>|") !== false
    || str_ends_with($titre, '.')
    || preg_match('/[\x00-\x1F\x7F]/', $titre)
) {
    ReponseJson::envoyerErreur("Le titre de la course est invalide (100 caractères maximum).");
}

// Paramètres de validation des classements PDF
$lesParametres = [
    'maxSize' => 2000 * 1024,
    'lesExtensions' => ['pdf'],
    'lesTypes' => ['application/pdf'],
];

// Vérification du fichier
$inputFile = new InputFile($fichier, $lesParametres);
if (!$inputFile->checkValidity()) {
    ReponseJson::envoyerErreur($inputFile->getValidationMessage());
}

// Copie du fichier
$fileManager = new FileManager(DOSSIER_WWW . '/data/classement', [
    ...$lesParametres,
    'renommerSiExiste' => true,
]);
$fileManager->copier($fichier['tmp_name'], $date . '_' . $titre . '.pdf');

// Envoi de la liste à jour des fichiers PDF
ReponseJson::envoyerLesDonnees($fileManager->getLesFichiers());
