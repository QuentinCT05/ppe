<?php
declare(strict_types=1);

namespace ClasseMetier;

use ClasseTechnique\Select;

/**
 * Consultations métier des résultats de course.
 */
class Resultat
{
    /**
     * Retourne les résultats de la course la plus récente disposant de résultats.
     *
     * @return array<int, array<string, mixed>>
     */
    public static function getDerniersResultats(): array
    {
        $sql = <<<SQL
            SELECT c.date, c.saison, c.distance,
                   r.place, r.categorie, r.placeCategorie, r.temps, r.club,
                   cou.id AS idCoureur, cou.nom, cou.prenom
            FROM resultat r
            INNER JOIN course c ON c.id = r.idCourse
            INNER JOIN coureur cou ON cou.id = r.idCoureur
            WHERE r.idCourse = (
                SELECT c2.id
                FROM course c2
                INNER JOIN resultat r2 ON r2.idCourse = c2.id
                ORDER BY c2.date DESC, c2.id DESC
                LIMIT 1
            )
            ORDER BY r.place ASC, r.temps ASC;
SQL;

        return (new Select())->getRows($sql);
    }
}
