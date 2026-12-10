import { Composant } from "./Composant.js";


export class IconePanier extends Composant {
    static template = `
        <button aria-label="Ouvrir le panier">
            <img src="images/cart-logo.png" height="50" alt="">
            <span class="badge" hidden></span>
        </button>
    `;

    static styles = `
        :host { display: inline-block; }
        button {
            position: relative;
            background: none;
            border: none;
            cursor: pointer;
            line-height: 0;
        }
        .badge {
            position: absolute;
            right: -8px;
            bottom: -10px;
            font-weight: bold;
            font-size: 0.95rem;
            line-height: 1;
            color: black;
        }
    `;

    constructor() {
        super();
        this.$("button").addEventListener("click", () => this.emettre("ouvrir-panier"));
    }

    set nombre(n) {
        this.$(".badge").textContent = n;
        this.$(".badge").hidden = n === 0;
    }
}

customElements.define("icone-panier", IconePanier);
