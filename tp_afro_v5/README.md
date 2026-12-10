# Afro Pixel — version 5 (orientée composants)

Web Components natifs (Custom Elements, Shadow DOM, modules ES), sans framework.

## Lancer
Les modules ES exigent un serveur HTTP (l'ouverture directe du fichier ne marche pas) :

    python3 -m http.server 8000

puis ouvrir http://localhost:8000/tpv1.html (ou utiliser Live Server dans VS Code).

## Arborescence
    composants/   un fichier par composant (HTML + CSS + comportement)
    modeles/      Produit et Panier, indépendants du DOM
    donnees/      catalogue des images

## Composants
    <app-boutique>          racine, possède le panier
    ├── <icone-panier>      badge, émet "ouvrir-panier"
    ├── <liste-produits>    grille
    │   └── <carte-produit>
    └── <modal-panier>      fenêtre du panier
        └── <ligne-panier>

Les données descendent par des propriétés, les actions remontent par des
événements personnalisés ("ajouter-panier", "retirer-panier").
