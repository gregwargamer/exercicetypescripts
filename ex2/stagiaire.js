"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Stagiaire = void 0;
var Stagiaire = /** @class */ (function () {
    function Stagiaire(nom, notes) {
        this.nom = nom;
        this.notes = notes;
    }
    Object.defineProperty(Stagiaire.prototype, "_nom", {
        get: function () {
            return this.nom;
        },
        set: function (value) {
            this.nom = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Stagiaire.prototype, "_notes", {
        get: function () {
            return this.notes;
        },
        set: function (value) {
            this.notes = value;
        },
        enumerable: false,
        configurable: true
    });
    Stagiaire.prototype.calculerMoyenne = function () {
        if (this.notes.length === 0) {
            return 0;
        }
        var somme = this.notes.reduce(function (a, b) { return a + b; }, 0);
        return somme / this.notes.length;
    };
    Stagiaire.prototype.trouverMax = function () {
        return Math.max.apply(Math, this.notes);
    };
    Stagiaire.prototype.trouverMin = function () {
        return Math.min.apply(Math, this.notes);
    };
    return Stagiaire;
}());
exports.Stagiaire = Stagiaire;
