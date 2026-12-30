-- =====================================================================
-- V7 : résumé d'une phrase affiché sur les cartes de projet (V2.1).
-- La description longue (summary) reste affichée au dépliage et dans le CV.
-- Le logo en spirale, nommé à tort vesty-shop-logo, est celui de SuperApp :
-- Vesty Shop s'affiche par son nom tant que son logo officiel manque.
-- =====================================================================
ALTER TABLE project
    ADD COLUMN card_summary_fr VARCHAR(160),
    ADD COLUMN card_summary_en VARCHAR(160),
    -- le résumé court existe dans les deux langues, ou dans aucune
    ADD CONSTRAINT project_card_summary_both_languages
        CHECK ((card_summary_fr IS NULL) = (card_summary_en IS NULL));

UPDATE project SET card_summary_fr = 'Application de transfert d''argent.',
                   card_summary_en = 'Money transfer application.' WHERE slug = 'wimo';
UPDATE project SET card_summary_fr = 'Prêt-à-porter et confection sur mesure.',
                   card_summary_en = 'Ready-to-wear and made-to-measure clothing.' WHERE slug = 'vesty-shop';
UPDATE project SET card_summary_fr = 'Solution de gestion scolaire.',
                   card_summary_en = 'School management solution.' WHERE slug = 'sekouh';
UPDATE project SET card_summary_fr = 'Projet numérique réalisé en équipe.',
                   card_summary_en = 'Digital project built as a team.' WHERE slug = 'superapp';

UPDATE project SET logo_url = NULL WHERE slug = 'vesty-shop';
