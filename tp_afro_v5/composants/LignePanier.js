import { Composant } from "./Composant.js";
import { Produit } from "../modeles/Produit.js";


export class LignePanier extends Composant {
    static template = `
        <div class="ligne">
            <img alt="">
            <div class="infos">
                <h3></h3>
                <p>Prix unitaire : <span class="prix"></span></p>
                <p>Quantité : <span class="quantite"></span></p>
                <p>Sous-total : <span class="sous-total"></span></p>
                <div class="controle">
                    <button class="plus" aria-label="Ajouter">+</button>
                    <span class="quantite"></span>
                    <button class="moins" aria-label="Retirer">-</button>
                </div>
            </div>
        </div>
    `;

    static styles = `
        :host { display: block; }
        .ligne { display: flex; align-items: center; gap: 24px; padding: 12px 0; }
        img {
            width: 120px;
            height: 120px;
            object-fit: cover;
            border-radius: 14px;
            flex-shrink: 0;
        }
        .infos { flex: 1; text-align: center; }
        h3 { color: #a8832d; margin: 0 0 6px; }
        p { margin: 6px 0; }
        .controle {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 12px;
            margin-top: 10px;
        }
        button { width: 32px; height: 28px; cursor: pointer; }
        @media (max-width: 480px) {
            .ligne { flex-direction: column; gap: 12px; }
        }
    `;

    #produit;

    constructor() {
        super();
        this.$(".plus").addEventListener("click", () =>
            this.emettre("ajouter-panier", { produit: this.#produit }));
        this.$(".moins").addEventListener("click", () =>
            this.emettre("retirer-panier", { produit: this.#produit }));
    }

    set ligne({ produit, quantite }) {
        this.#produit = produit;
        this.$("img").src = produit.url;
        this.$("img").alt = produit.nom;
        this.$("h3").textContent = produit.nom;
        this.$(".prix").textContent = produit.prixFormate;
        this.$(".sous-total").textContent = Produit.formater(produit.prix * quantite);
        this.shadowRoot.querySelectorAll(".quantite")
            .forEach(element => element.textContent = quantite);
    }
}

customElements.define("ligne-panier", LignePanier);