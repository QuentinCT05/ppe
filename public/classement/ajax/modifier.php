<?php
declare(strict_types=1);

use ClasseTechnique\FileManager;
use ClasseTechnique\InputFile;
use ClasseTechnique\ReponseJson;
use ClasseTechnique\Requete;

require $_SERVER['DOCUMENT_ROOT'] . '/../bootstrap/bootstrap.php';

Requete::exigerPost();

$nomFichier = Requete::postString('nomFichier');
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

$fileManager = new FileManager(DOSSIER_WWW . '/data/classement');
if (!$fileManager->existe($nomFichier)) {
    ReponseJson::envoyerErreur("Le classement à modifier est introuvable.");
}

$parametres = [
    'maxSize' => 1000 * 1024,
    'lesExtensions' => ['pdf'],
    'lesTypes' => ['application/pdf'],
];
$fichierTeleverse = $_FILES['fichier'] ?? null;
$inputFile = null;
if ($fichierTeleverse !== null && $fichierTeleverse['error'] !== UPLOAD_ERR_NO_FILE) {
    $inputFile = new InputFile($fichierTeleverse, $parametres);
    if (!$inputFile->checkValidity()) {
        ReponseJson::envoyerErreur($inputFile->getValidationMessage());
    }
}

$nouveauNom = $date . '_' . $titre . '.pdf';
$repertoire = $fileManager->getRepertoire();
$ancienChemin = $repertoire . DIRECTORY_SEPARATOR . $nomFichier;
$nouveauChemin = $repertoire . DIRECTORY_SEPARATOR . $nouveauNom;

if ($nouveauNom !== $nomFichier && $fileManager->existe($nouveauNom)) {
    ReponseJson::envoyerErreur("Un classement porte déjà ce nom et cette date.");
}

if ($nouveauNom !== $nomFichier && !rename($ancienChemin, $nouveauChemin)) {
    ReponseJson::envoyerErreur("Le classement n'a pas pu être renommé.");
}

if ($inputFile !== null) {
    try {
        $fileManager->remplacer($inputFile->getTmpName(), $nouveauNom);
    } catch (\Throwable $erreur) {
        if ($nouveauNom !== $nomFichier && is_file($nouveauChemin)) {
            rename($nouveauChemin, $ancienChemin);
        }
        throw $erreur;
    }
}

ReponseJson::envoyerLesDonnees($fileManager->getLesFichiers());
