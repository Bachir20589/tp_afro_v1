import { Composant } from "./Composant.js";
import "./IconePanier.js";
import "./ListeProduits.js";
import "./ModalPanier.js";
import { Panier } from "../modeles/Panier.js";
import { Produit } from "../modeles/Produit.js";
import { images } from "../donnees/images.js";


export class AppBoutique extends Composant {
    static template = `
        <header>
            <icone-panier></icone-panier>
            <h1>afro pixel</h1>
            <h2>LA RÉFÉRENCE DANS LA VENTE D'IMAGES DE QUALITÉ</h2>
            <hr>
            <hr>
        </header>
        <liste-produits></liste-produits>
        <modal-panier></modal-panier>
    `;

    static styles = `
        :host { display: block; }
        header { position: relative; text-align: center; color: rgb(224, 154, 62); }
        h1 { margin: 10px 0; }
        h2 { margin-bottom: 10px; }
        icone-panier { position: absolute; right: 10px; top: 10px; }
    `;

    #panier = new Panier();

    constructor() {
        super();
        this.$("liste-produits").produits = images.map(donnee => new Produit(donnee));

        this.addEventListener("ajouter-panier", e => this.#panier.ajouter(e.detail.produit));
        this.addEventListener("retirer-panier", e => this.#panier.retirer(e.detail.produit));
        this.addEventListener("ouvrir-panier", () => this.$("modal-panier").ouvrir());
        this.#panier.addEventListener("changement", () => this.#actualiser());

        this.#actualiser();
    }

    #actualiser() {
        this.$("liste-produits").majQuantites(this.#panier);
        this.$("icone-panier").nombre = this.#panier.nombreArticles;
        this.$("modal-panier").panier = this.#panier;
    }
}

customElements.define("app-boutique", AppBoutique);
