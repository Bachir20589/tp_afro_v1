const styleCommun = new CSSStyleSheet();
styleCommun.replaceSync(`
    * { padding: 0; margin: 0; }
    [hidden] { display: none !important; }
`);

const cache = new Map();


export class Composant extends HTMLElement {
    constructor() {
        super();
        const classe = this.constructor;

        if (!cache.has(classe)) {
            const template = document.createElement("template");
            template.innerHTML = classe.template;
            const style = new CSSStyleSheet();
            style.replaceSync(classe.styles);
            cache.set(classe, { template, style });
        }

        const { template, style } = cache.get(classe);
        this.attachShadow({ mode: "open" });
        this.shadowRoot.adoptedStyleSheets = [styleCommun, style];
        this.shadowRoot.append(template.content.cloneNode(true));
    }

    $(selecteur) {
        return this.shadowRoot.querySelector(selecteur);
    }

    
    emettre(nom, detail) {
        this.dispatchEvent(new CustomEvent(nom, { detail, bubbles: true, composed: true }));
    }
}
