"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Main = void 0;
var Adresses_1 = require("./Adresses");
var Personnes_1 = require("./Personnes");
var ListePersonnes_1 = require("./ListePersonnes");
var Main = /** @class */ (function () {
    function Main() {
    }
    Main.main = function () {
        console.log("démarrage programme ex3");
        var listePersonnes = Main.initialiserListePersonnes();
        //test findbynom
        var personneAdam = listePersonnes.findByNom("Adam");
        if (personneAdam) {
            console.log("Personne trouv\u00E9e par nom: ".concat(personneAdam.getInfoComplete()));
        }
        //test findbycodepostal
        var hasCodePostal = listePersonnes.findByCodePostal("75001");
        console.log("code postal 75001: ".concat(hasCodePostal ? "Oui" : "Non"));
        //test countpersonneville
        var countParis = listePersonnes.countPersonneVille("Paris");
        console.log("Nombre d'adresses \u00E0 Paris: ".concat(countParis));
        listePersonnes.editPersonneNom("Adam", "Jean");
        console.log("modification de Adam vers Jean:");
        listePersonnes.afficherPersonnes();
        //test editPersonneVille
        listePersonnes.editPersonneVille("Maxime", "Marseille");
        console.log("modification ville de Maxime vers Marseille:");
        listePersonnes.afficherPersonnes();
    };
    Main.initialiserListePersonnes = function () {
        //creation des adresses
        var adresse1 = new Adresses_1.Adresse("123 Rue de la Paix", "Paris", "75001");
        var adresse2 = new Adresses_1.Adresse("456 Avenue des Champs", "Lyon", "69001");
        var adresse3 = new Adresses_1.Adresse("789 Boulevard Saint-Germain", "Paris", "75006");
        var adresse4 = new Adresses_1.Adresse("321 Rue du Commerce", "Marseille", "13001");
        //creation des personnes
        var personne1 = new Personnes_1.Personne("Adam", "H", [adresse1.clone(), adresse3.clone()]);
        var personne2 = new Personnes_1.Personne("Maxime", "H", [adresse2.clone()]);
        var personne3 = new Personnes_1.Personne("Sophie", "F", [adresse4.clone()]);
        var personne4 = new Personnes_1.Personne("Marie", "F", [adresse1.clone(), adresse2.clone()]);
        var personnes = [personne1, personne2, personne3, personne4];
        var listePersonnes = new ListePersonnes_1.ListePersonnes(personnes);
        console.log("Liste des personnes initialisée:");
        listePersonnes.afficherPersonnes();
        return listePersonnes;
    };
    return Main;
}());
exports.Main = Main;
Main.main();
