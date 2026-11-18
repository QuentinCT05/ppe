<?php

declare(strict_types=1);

use ClasseTechnique\FileManager;
use ClasseTechnique\Page;

/** @noinspection PhpIncludeInspection */
require $_SERVER['DOCUMENT_ROOT'] . "/../bootstrap/bootstrap.php";

$fileManager = new FileManager(DOSSIER_WWW . '/data/classement', [
    'lesExtensions' => ['pdf'],
]);

$lesFichiers = array_values(array_filter(
    $fileManager->getLesFichiers(),
    static fn(string $nomFichier): bool => preg_match('/4[\s_-]*saisons?/i', $nomFichier) === 1
));

$page = new Page();
$page->setTitre('Classements 4 Saisons')
    ->setDonnee('lesFichiers', $lesFichiers)
    ->afficher();
