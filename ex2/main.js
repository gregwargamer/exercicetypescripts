"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Main = void 0;
var formation_1 = require("./formation");
var stagiaire_1 = require("./stagiaire");
var Main = /** @class */ (function () {
    function Main() {
    }
    Main.main = function () {
        //initialisation des donnéees
        console.log("demarrage programme ex2");
        var formation = Main.initialiserFormation();
    };
    Main.initialiserFormation = function () {
        var stagiaire1 = new stagiaire_1.Stagiaire("Adam", [12, 15, 17]);
        var stagiaire2 = new stagiaire_1.Stagiaire("Maxime", [18, 16, 19]);
        var stagiaire3 = new stagiaire_1.Stagiaire("Mathieu", [10, 13, 11]);
        var stagiare4 = new stagiaire_1.Stagiaire("Gregoire", [14, 17, 15]);
        var stagiaires = [stagiaire1, stagiaire2, stagiaire3, stagiare4];
        var formation = new formation_1.Formation("typescrypt", 90, stagiaires);
        console.log("la moyenne de la formation est: ".concat(formation.calculerMoyenneFormation().toFixed(2)));
        console.log("le stagiaire avec la meilleure moyenne est: ".concat(formation.getNomMax()));
        // afficher la note minimale du meilleur stagiaire
        formation.afficherMinMax();
        // trouver la moyenne par nom
        formation.trouverMoyenneParNom("Adam");
        formation.trouverMoyenneParNom("Maxime");
        formation.trouverMoyenneParNom("Mathieu");
        formation.trouverMoyenneParNom("Gregoire");
        return formation;
    };
    return Main;
}());
exports.Main = Main;
Main.main();
