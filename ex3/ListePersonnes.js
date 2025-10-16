"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListePersonnes = void 0;
var ListePersonnes = /** @class */ (function () {
    function ListePersonnes(personnes) {
        this._personnes = personnes;
    }
    Object.defineProperty(ListePersonnes.prototype, "personnes", {
        get: function () {
            return this._personnes;
        },
        enumerable: false,
        configurable: true
    });
    ListePersonnes.prototype.ajouterPersonne = function (unePersonne) {
        this._personnes.push(unePersonne);
    };
    ListePersonnes.prototype.afficherPersonne = function (unePersonne) {
        console.log(unePersonne.getInfoComplete());
    };
    ListePersonnes.prototype.afficherPersonnes = function () {
        this._personnes.forEach(function (personne) {
            console.log(personne.getInfoComplete());
        });
    };
    //3
    ListePersonnes.prototype.findByNom = function (nom) {
        return this._personnes.find(function (personne) { return personne.nom === nom; });
    };
    //4
    ListePersonnes.prototype.findByCodePostal = function (codePostal) {
        return this._personnes.some(function (personne) {
            return personne.adresses.some(function (adresse) { return adresse.codePostal === codePostal; });
        });
    };
    //5
    ListePersonnes.prototype.countPersonneVille = function (ville) {
        return this._personnes.reduce(function (count, personne) {
            return count + personne.adresses.filter(function (adresse) { return adresse.ville === ville; }).length;
        }, 0);
    };
    //6
    ListePersonnes.prototype.editPersonneNom = function (oldNom, newNom) {
        this._personnes.forEach(function (personne) {
            if (personne.nom === oldNom) {
                personne.nom = newNom;
            }
        });
    };
    //7 modification la ville d'une personne
    ListePersonnes.prototype.editPersonneVille = function (nom, newVille) {
        this._personnes.forEach(function (personne) {
            if (personne.nom === nom) {
                personne.adresses.forEach(function (adresse) {
                    adresse.ville = newVille;
                });
            }
        });
    };
    return ListePersonnes;
}());
exports.ListePersonnes = ListePersonnes;
