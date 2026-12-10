import { Composant } from "./Composant.js";
import "./CarteProduit.js";


export class ListeProduits extends Composant {
    static template = `<div class="grille"></div>`;

    static styles = `
        :host { display: block; }
        .grille {
            width: 90%;
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 50px;
            margin: 40px auto;
        }
    `;

    #cartes = [];

    set produits(produits) {
        this.#cartes = produits.map(produit => {
            const carte = document.createElement("carte-produit");
            carte.produit = produit;
            return carte;
        });
        this.$(".grille").replaceChildren(...this.#cartes);
    }

    majQuantites(panier) {
        for (const carte of this.#cartes) {
            carte.quantite = panier.quantite(carte.produit.id);
        }
    }
}

customElements.define("liste-produits", ListeProduits);
