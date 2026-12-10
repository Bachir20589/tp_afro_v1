import { Composant } from "./Composant.js";
import "./LignePanier.js";
import { Produit } from "../modeles/Produit.js";


export class ModalPanier extends Composant {
    static template = `
        <dialog aria-labelledby="titre">
            <div class="boite">
                <button class="fermer" aria-label="Fermer">&times;</button>
                <h2 id="titre">Mon panier</h2>
                <p class="vide">Votre panier est vide.</p>
                <div class="lignes"></div>
                <div class="resume">
                    <hr>
                    <p>Nombre d'articles : <strong class="nombre"></strong></p>
                    <p>Montant total : <strong class="total"></strong></p>
                </div>
            </div>
        </dialog>
    `;

    static styles = `
        dialog {
            margin: auto;
            border: none;
            border-radius: 20px;
            width: calc(100% - 32px);
            max-width: 550px;
            max-height: 90vh;
            background: #fff;
        }
        dialog::backdrop { background: rgba(0, 0, 0, 0.55); }
        .boite { position: relative; padding: 24px 24px 28px; }
        h2 {
            text-align: center;
            text-transform: uppercase;
            color: rgb(224, 154, 62);
            margin: 12px 0 28px;
        }
        .fermer {
            position: absolute;
            top: 12px;
            right: 16px;
            background: none;
            border: none;
            font-size: 2rem;
            line-height: 1;
            cursor: pointer;
        }
        .vide { text-align: center; margin: 30px 0; }
        hr { border: none; border-top: 1px solid #aaa; margin: 12px 0 24px; }
        .resume { text-align: center; }
        .resume p { margin: 10px 0; }
    `;

    #elements = new Map(); // id du produit -> <ligne-panier>

    constructor() {
        super();
        const dialog = this.$("dialog");
        this.$(".fermer").addEventListener("click", () => dialog.close());
        // La touche Échap est gérée nativement par <dialog>.
        dialog.addEventListener("click", e => {
            if (e.target === dialog) dialog.close(); // clic sur le fond
        });
        dialog.addEventListener("close", () => document.body.style.overflow = "");
    }

    ouvrir() {
        this.$("dialog").showModal();
        document.body.style.overflow = "hidden";
    }

    set panier(panier) {
        const articles = panier.articles;
        const presents = new Set(articles.map(a => a.produit.id));

        for (const [id, element] of this.#elements) {
            if (!presents.has(id)) {
                element.remove();
                this.#elements.delete(id);
            }
        }

        // Les lignes existantes sont réutilisées : le focus clavier est conservé.
        for (const article of articles) {
            let element = this.#elements.get(article.produit.id);
            if (!element) {
                element = document.createElement("ligne-panier");
                this.#elements.set(article.produit.id, element);
                this.$(".lignes").append(element);
            }
            element.ligne = article;
        }

        this.$(".vide").hidden = articles.length > 0;
        this.$(".resume").hidden = articles.length === 0;
        this.$(".nombre").textContent = panier.nombreArticles;
        this.$(".total").textContent = Produit.formater(panier.total);
    }
}

customElements.define("modal-panier", ModalPanier);
