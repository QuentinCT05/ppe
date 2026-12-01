<?php
declare(strict_types=1);

use ClasseMetier\Classement;
use ClasseMetier\Epreuve;
use ClasseTechnique\FileManager;
use ClasseTechnique\Page;

/** @noinspection PhpIncludeInspection */
require $_SERVER['DOCUMENT_ROOT'] . "/../bootstrap/bootstrap.php";

// alimentation de l'interface
// Chargement des derniers classements publiés à la date la plus récente
$repertoireClassement = DOSSIER_WWW . '/data/classement';
$lesClassements = (new FileManager($repertoireClassement))->getLesFichiers();
$classementsValides = [];

foreach ($lesClassements as $nomFichier) {
    if (preg_match('/^(\d{4}-\d{2}-\d{2})[_ -]+(.+)\.pdf$/i', $nomFichier, $correspondance) !== 1) {
        continue;
    }

    $date = \DateTimeImmutable::createFromFormat('!Y-m-d', $correspondance[1]);
    if (!$date || $date->format('Y-m-d') !== $correspondance[1]) {
        continue;
    }

    $titre = trim($correspondance[2]);
    $classementsValides[] = [
        'date' => $date->format('Y-m-d'),
        'titre' => $titre,
        'url' => '/data/classement/' . rawurlencode($nomFichier),
    ];
}

$derniersClassements = [];
if ($classementsValides !== []) {
    $dateLaPlusRecente = max(array_column($classementsValides, 'date'));
    $derniersClassements = array_slice(
        array_values(array_filter(
            $classementsValides,
            static fn(array $classement): bool => $classement['date'] === $dateLaPlusRecente
        )),
        0,
        3
    );
}

// Alimentation et affichage de l'interface
$page = new Page();
$page->setDonnee('laProchaineEpreuve', Epreuve::getProchaineEpreuve())
    ->setDonnee('derniersClassements', $derniersClassements)
    ->afficher();
