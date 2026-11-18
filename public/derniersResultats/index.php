<?php

declare(strict_types=1);

use ClasseTechnique\FileManager;
use ClasseTechnique\Page;

/** @noinspection PhpIncludeInspection */
require $_SERVER['DOCUMENT_ROOT'] . "/../bootstrap/bootstrap.php";

$fileManager = new FileManager(DOSSIER_WWW . '/data/classement', [
    'lesExtensions' => ['pdf'],
]);

$page = new Page();
$page->setTitre('Tous les résultats')
    ->setDonnee('lesFichiers', $fileManager->getLesFichiers())
    ->afficher();
