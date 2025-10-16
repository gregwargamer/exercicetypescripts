"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Adresse = void 0;
var Adresse = /** @class */ (function () {
    //constructeur
    function Adresse(rue, ville, codePostal) {
        this._rue = rue;
        this._ville = ville;
        this._codePostal = codePostal;
    }
    Object.defineProperty(Adresse.prototype, "rue", {
        //getters et setters
        get: function () { return this._rue; },
        set: function (value) { this._rue = value; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Adresse.prototype, "ville", {
        get: function () { return this._ville; },
        set: function (value) { this._ville = value; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Adresse.prototype, "codePostal", {
        get: function () { return this._codePostal; },
        set: function (value) { this._codePostal = value; },
        enumerable: false,
        configurable: true
    });
    Adresse.prototype.getAdresseComplete = function () {
        return "".concat(this._rue, ", ").concat(this._ville, ", ").concat(this._codePostal);
    };
    // clonee adresse sinon il change tout
    Adresse.prototype.clone = function () {
        return new Adresse(this._rue, this._ville, this._codePostal);
    };
    return Adresse;
}());
exports.Adresse = Adresse;
