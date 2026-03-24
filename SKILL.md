---
name: restaurant-detail-obsession
description: Obsession du détail pour sites vitrines de restaurants. Active une checklist de micro-détails UX, visuels, SEO et sensoriels qui différencient un site "correct" d'un site qui donne faim. Couvre la typographie gastronomique, les micro-interactions culinaires, le storytelling d'adresse de quartier, le SEO local de précision, et l'accessibilité sensorielle.
triggers:
  - restaurant website
  - food detail
  - menu page
  - culinary UX
  - restaurant SEO local
  - gastronomic typography
---

# Restaurant Detail Obsession

Ce skill active un niveau de détail exceptionnel pour les sites vitrines de restaurants. Chaque décision de design, de contenu et de code est passée au crible d'une question : **"Est-ce que ça donne plus faim ?"**

## Niveau 1 — Fondamentaux (Toujours Appliquer)

### Typographie Gastronomique

La typographie d'un site de restaurant n'est pas de la typographie web classique. Elle doit évoquer un **objet imprimé** — une carte de restaurant, un menu calligraphié, une ardoise de bistrot.

**Règles** :
- Les noms de plats sont TOUJOURS en titre (capitalize), jamais en MAJUSCULES complètes (agressif)
- Les prix sont alignés à droite avec des leaders visuels (pointillés ou espace) comme sur une vraie carte
- Les descriptions de plats utilisent une taille de police inférieure au nom, en italique ou poids léger
- Les catégories de menu (Couscous, Tajines, Grillades) utilisent la police display, pas la body
- L'espacement entre les items du menu est généreux — on ne compresse JAMAIS un menu
- Les prix n'ont pas de symbole € devant mais derrière (19€ pas €19), et pas de décimales si prix rond

```css
/* Bonne hiérarchie de carte */
.menu-item-name { 
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: 0.01em;
}
.menu-item-description {
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 300;
  font-style: italic;
  color: var(--color-text-muted);
  margin-top: 0.25rem;
}
.menu-item-price {
  font-family: var(--font-display);
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  white-space: nowrap;
}
```

### Couleurs & Température

- Un site de restaurant doit être **chaud**. Jamais de blanc pur (#FFFFFF), jamais de noir pur (#000000), jamais de gris bleuté
- La température de couleur globale doit tirer vers l'ambre/sépia — comme une photo au coucher du soleil ou un intérieur éclairé aux bougies
- Les ombres sont TOUJOURS chaudes (teintées de la couleur primaire), jamais grises
- Les overlays sur images sont des dégradés chauds (ambre → transparent), pas noirs

```css
/* BIEN */
--shadow-card: 0 4px 20px rgba(140, 80, 40, 0.12);
--overlay-hero: linear-gradient(to top, rgba(44, 24, 16, 0.85), transparent);

/* MAL */
--shadow-card: 0 4px 20px rgba(0, 0, 0, 0.1);
--overlay-hero: linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent);
```

### SEO Local — Non Négociable

Pour un restaurant de quartier, le SEO local est littéralement la survie digitale. Chaque page doit contenir :

- **NAP cohérent** (Name, Address, Phone) — identique partout, caractère pour caractère
- **JSON-LD Restaurant** sur la page d'accueil avec `geo`, `openingHoursSpecification`, `servesCuisine`, `menu`, `aggregateRating`
- **JSON-LD Menu** sur la page carte avec chaque `MenuItem` typé
- **Balise `<address>`** HTML sémantique dans le footer
- **Micro-données** pour les horaires (schema.org/OpeningHoursSpecification)
- **hreflang** si multilingue (FR par défaut, EN optionnel vu la clientèle touristique du 14ᵉ)
- **Google Maps embed** avec `loading="lazy"` et API key restreinte

### Accessibilité Sensorielle

Un restaurant s'adresse à tous les sens. Le site doit compenser le canal visuel unique :

- Les images de plats ont des `alt` DESCRIPTIFS et APPETISSANTS : pas "couscous-royal.jpg" mais "Couscous Royal servi dans un grand plat en terre cuite, semoule dorée, morceaux d'agneau fondants, merguez grillées, bouillon fumant"
- Les horaires sont dans un `<table>` accessible, pas une liste décorative
- Le numéro de téléphone est un lien `tel:` avec `aria-label="Appeler Aux Brochettes au 01 45 42 13 44"`
- Le menu est navigable au clavier avec focus visible sur chaque plat

---

## Niveau 2 — Différenciation (Appliquer selon contexte)

### Micro-Interactions Culinaires

Les interactions doivent évoquer subtilement le monde de la restauration :

**Hover sur un plat du menu** :
```typescript
// L'image se révèle doucement, comme la cloche qu'on soulève
const menuItemVariants = {
  rest: { 
    scale: 1, 
    boxShadow: "0 2px 8px rgba(140, 80, 40, 0.08)" 
  },
  hover: { 
    scale: 1.02, 
    boxShadow: "0 8px 32px rgba(140, 80, 40, 0.18)",
    transition: { type: "spring", stiffness: 200, damping: 20 }
  },
};
```

**Scroll sur la page carte** :
- Les catégories se fixent en sticky (comme les onglets d'une carte de restaurant)
- Les items apparaissent en stagger léger (comme les plats qu'on pose sur la table)
- Le header se compresse au scroll avec un changement de fond (transparent → fond chaud)

**Loader / États vides** :
- Skeleton shimmer dans les tons sable/cuivre, pas gris
- Placeholder d'image : motif géométrique subtil dans la palette, pas de carré gris

### Storytelling d'Adresse Cachée

Aux Brochettes est une adresse de quartier qu'on se refile. Le site doit transmettre ce sentiment de **découverte** :

- La section "Nous trouver" ne montre pas juste une map — elle raconte le chemin : "Descendez à Pernety, prenez la rue du Moulin Vert, passez devant le BOB Hotel, c'est juste après sur votre droite"
- Mentionner les repères locaux (Église Notre-Dame-du-Travail, Impasse du Moulin Vert, Place de la Garenne)
- Évoquer l'ambiance village du quartier — "une des dernières rues piétonnes pavées de Paris"
- La section "Notre Histoire" doit raconter la transmission père → fils sans tomber dans le pathos

### Détails Visuels de Restaurant

- **Séparateurs** : Utiliser des éléments graphiques inspirés de la vaisselle orientale (une ligne avec un petit losange, un motif simple en SVG inline) plutôt que des `<hr>` basiques
- **Numérotation** : Les catégories du menu n'ont pas besoin de numéros — personne ne numérote sa carte
- **Badges** : "Signature", "Populaire", "Fait maison" en badges subtils, pas fluorescents
- **Footer** : Inclure le SIREN discrètement (obligation légale), les liens vers Uber Eats et les plateformes d'avis
- **Favicon** : Un pictogramme de brochette stylisé ou la lettre B dans la police display, PAS un emoji

---

## Niveau 3 — Excellence (Pour aller au bout)

### Optimisation des Images de Plats

Les images de plats sont le nerf de la guerre. Si le restaurant n'a pas de photos professionnelles :

- Utiliser des placeholders stylisés (illustration line-art de chaque plat dans la palette cuivre/crème)
- OU proposer un template de brief photo pour le patron (angles, éclairage, vaisselle)
- JAMAIS de photos stock génériques de couscous — mieux vaut pas de photo qu'une fausse photo

Si des photos existent :
- Crop intelligent centré sur le plat (pas sur la nappe)
- Color grading chaud uniforme (LUT ambre)
- Format portrait pour mobile, paysage pour desktop (art direction avec `<picture>`)
- Tailles : hero 1920×1080, cards 600×400, thumbs 300×200

### Performance Obsessionnelle

- **Fonts** : Subset unicode-range (latin + latin-extended, pas le grec ou le cyrillique)
- **Critical CSS** : Inline le CSS above-the-fold, defer le reste
- **Images hero** : Preload avec `fetchpriority="high"`, format AVIF avec fallback WebP
- **Map** : Charger Google Maps UNIQUEMENT quand la section est visible (IntersectionObserver)
- **Third-party** : Zéro script externe au chargement initial (analytics en `afterInteractive`)

### Le Test du Patron

Avant de considérer le site fini, se poser ces questions :

1. **Le patron peut-il modifier les prix ?** → Les prix sont dans un JSON, pas en dur dans le JSX
2. **Le patron peut-il changer les horaires du dimanche ?** → Horaires dans un fichier de config
3. **Un client qui cherche "couscous près de Pernety" sur Google trouve-t-il le site ?** → Tester réellement
4. **Un client pressé sur mobile peut-il appeler en 2 taps ?** → CTA téléphone visible et sticky
5. **Le site marche-t-il sans JavaScript ?** → Les infos essentielles (adresse, horaires, téléphone) sont en SSR
6. **La page met-elle plus de 3 secondes à charger en 3G ?** → Tester avec Lighthouse en throttled
7. **Un malvoyant peut-il naviguer le menu complet au clavier ?** → Tester avec VoiceOver/NVDA

### Easter Eggs & Touches d'Âme

- Un `<title>` de page qui change quand on revient : "Aux Brochettes — Vous nous manquiez déjà 🍖"
- Un message dans la console : `// Si vous lisez ça, venez goûter le couscous mouton. Vous nous remercierez.`
- Le footer qui affiche "Ouvert" ou "Fermé" en temps réel selon les horaires
- Un compteur discret : "Depuis 43 ans au service de votre gourmandise"
- La palette qui s'adapte subtilement à l'heure : tons plus chauds le soir (dark mode automatique après 19h)

---

## Anti-Patterns — Ce Qu'on Ne Fait JAMAIS

| Anti-Pattern | Pourquoi | Alternative |
|---|---|---|
| Carousel auto-play de photos | Personne ne le regarde, ça plombe le CLS | Grille statique ou galerie manuelle |
| Musique de fond | Crime contre l'humanité | Rien |
| Pop-up newsletter | C'est un restaurant, pas un SaaS | Lien discret vers Instagram |
| Chat bot | Le patron répond au téléphone | Click-to-call proéminent |
| Animation de chargement complexe | Le client veut l'adresse, pas un spectacle | Skeleton + SSR |
| Menu en PDF | Impossible à crawler, horrible sur mobile | Menu HTML structuré |
| Photo stock "famille heureuse mange" | Faux, tout le monde le voit | Vraies photos ou rien |
| Fond vidéo en hero | Pèse 15 Mo, freeze sur mobile | Image optimisée + animation CSS subtile |
| "Réservez sur TheFork" en CTA principal | Commission inutile pour un petit resto | Téléphone direct |
