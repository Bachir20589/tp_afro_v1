export class Produit {
    constructor({ id, nom, prix, categorie, url }) {
        this.id = id;
        this.nom = nom;
        this.prix = prix;
        this.categorie = categorie;
        this.url = url;
    }

    static formater(montant) {
        return montant.toLocaleString("fr-FR") + " CFA";
    }

    get prixFormate() {
        return Produit.formater(this.prix);
    }
}
