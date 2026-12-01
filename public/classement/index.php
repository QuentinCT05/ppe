<?php

declare(strict_types=1);

use ClasseTechnique\FileManager;
use ClasseTechnique\Page;

/** @noinspection PhpIncludeInspection */
require $_SERVER['DOCUMENT_ROOT'] . "/../bootstrap/bootstrap.php";

// Instanciation d'un objet FileManager afin de récupérer les fichiers PDF du dossier des classements
$dossierPdf = DOSSIER_WWW . '/data/classement';
$fileManager = new FileManager($dossierPdf);
$lesParametres = [
    'maxSize' => 2000 * 1024,
    'lesExtensions' => ['pdf'],
    'lesTypes' => ['application/pdf'],
];

// Alimentation et affichage de l'interface
$page = new Page();

$page->setTitre("Téléversement d'un classement PDF")
    ->setDonnee('lesFichiers', $fileManager->getLesFichiers())
    ->setDonnee('lesParametres', $lesParametres)
    ->setDonnee('repertoire', substr($dossierPdf, strlen(DOSSIER_WWW)))
    ->avecJeton()
    ->afficher();