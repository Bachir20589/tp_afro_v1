import { Composant } from "./Composant.js";


export class CarteProduit extends Composant {
    static template = `
        <article>
            <img alt="">
            <h3></h3>
            <p>Prix : <span class="prix"></span></p>
            <p>Catégorie : <span class="categorie"></span></p><br>
            <button class="plus" aria-label="Ajouter au panier">+</button>
            <span class="quantite">0</span>
            <button class="moins" aria-label="Retirer du panier">-</button>
        </article>
    `;

    static styles = `
        :host { display: block; }
        article {
            border: 3px solid gray;
            border-radius: 15px;
            padding: 10px;
            text-align: center;
            height: 350px;
        }
        img {
            width: 100%;
            height: 200px;
            object-fit: cover;
            border-radius: 12px;
        }
        button { padding: 5px; color: black; }
    `;

    #produit;

    constructor() {
        super();
        this.$(".plus").addEventListener("click", () =>
            this.emettre("ajouter-panier", { produit: this.#produit }));
        this.$(".moins").addEventListener("click", () =>
            this.emettre("retirer-panier", { produit: this.#produit }));
    }

    set produit(produit) {
        this.#produit = produit;
        this.$("img").src = produit.url;
        this.$("img").alt = produit.nom;
        this.$("h3").textContent = produit.nom;
        this.$(".prix").textContent = produit.prixFormate;
        this.$(".categorie").textContent = produit.categorie;
    }

    get produit() {
        return this.#produit;
    }

    set quantite(valeur) {
        this.$(".quantite").textContent = valeur;
    }
}

customElements.define("carte-produit", CarteProduit);
