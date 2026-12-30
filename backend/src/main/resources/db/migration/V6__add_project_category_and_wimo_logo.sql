-- =====================================================================
-- V6 : catégorie affichée sur les cartes de projet (refonte V2)
-- et logo officiel de WIMO
-- =====================================================================
ALTER TABLE project
    ADD COLUMN category_fr VARCHAR(60),
    ADD COLUMN category_en VARCHAR(60),
    -- la catégorie existe dans les deux langues, ou dans aucune
    ADD CONSTRAINT project_category_both_languages
        CHECK ((category_fr IS NULL) = (category_en IS NULL));

UPDATE project SET category_fr = 'Fintech', category_en = 'Fintech' WHERE slug = 'wimo';
UPDATE project SET category_fr = 'Commerce', category_en = 'E-commerce' WHERE slug = 'vesty-shop';
UPDATE project SET category_fr = 'Éducation', category_en = 'Education' WHERE slug = 'sekouh';
UPDATE project SET category_fr = 'Projet collaboratif', category_en = 'Collaborative project' WHERE slug = 'superapp';

UPDATE project SET logo_url = '/images/projects/wimo-logo.webp' WHERE slug = 'wimo';
