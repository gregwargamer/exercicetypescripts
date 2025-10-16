"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Personne = void 0;
var Personne = /** @class */ (function () {
    //constructeur, sexe H ou F
    function Personne(nom, sexe, adresses) {
        if (adresses === void 0) { adresses = []; }
        if (sexe !== "H" && sexe !== "F") {
            throw new Error("Le sexe doit être H ou F");
        }
        this._nom = nom;
        this._sexe = sexe;
        this._adresses = adresses;
    }
    Object.defineProperty(Personne.prototype, "nom", {
        //getters et setters
        get: function () { return this._nom; },
        set: function (value) { this._nom = value; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Personne.prototype, "sexe", {
        get: function () { return this._sexe; },
        set: function (value) {
            if (value !== "H" && value !== "F") {
                throw new Error("Le sexe doit être H ou F");
            }
            this._sexe = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Personne.prototype, "adresses", {
        get: function () { return this._adresses; },
        set: function (value) { this._adresses = value; },
        enumerable: false,
        configurable: true
    });
    Personne.prototype.getAdresseComplete = function () {
        return this._adresses.map(function (adresse) { return adresse.getAdresseComplete(); }).join(" | ");
    };
    Personne.prototype.ajouterAdresse = function (uneAdresse) {
        this._adresses.push(uneAdresse);
    };
    Personne.prototype.getInfoComplete = function () {
        return "".concat(this._nom, ", ").concat(this._sexe, ", ").concat(this._adresses.map(function (adresse) { return adresse.getAdresseComplete(); }).join(" | "));
    };
    return Personne;
}());
exports.Personne = Personne;
