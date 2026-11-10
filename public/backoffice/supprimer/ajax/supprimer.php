<?php

declare(strict_types=1);

use ClasseTechnique\FileManager;
use ClasseTechnique\ReponseJson;
use ClasseTechnique\Requete;

/** @noinspection PhpIncludeInspection */
require $_SERVER['DOCUMENT_ROOT'] . '/../bootstrap/bootstrap.php';

Requete::exigerPost();

$nomFichier = Requete::postString('nomFichier');
if (!$nomFichier || strtolower(pathinfo($nomFichier, PATHINFO_EXTENSION)) !== 'pdf') {
    ReponseJson::envoyerErreur("Aucun classement PDF valide n'a été spécifié.");
}

$fileManager = new FileManager(DOSSIER_WWW . '/data/classement', [
    'lesExtensions' => ['pdf'],
]);

if (!$fileManager->supprimer($nomFichier)) {
    ReponseJson::envoyerErreur("Le classement n'a pas pu être supprimé.");
}

ReponseJson::envoyerLesDonnees($fileManager->getLesFichiers());
