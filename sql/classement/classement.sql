CREATE TABLE classement (
                            id INT AUTO_INCREMENT PRIMARY KEY,
                            titre VARCHAR(100) NOT NULL,
                            date DATE NOT NULL,
                            lienPdf VARCHAR(255) NOT NULL
);

INSERT INTO classement (titre, date, lienPdf)
VALUES ('5km d''Amiens-métropole', '2026-09-20', '2026-09-20 demi-finale des 5km d''amiens-metropole.pdf');