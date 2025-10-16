"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TroisPoint = void 0;
var TroisPoint = /** @class */ (function () {
    function TroisPoint(_p1, _p2, _p3) {
        this._p1 = _p1;
        this._p2 = _p2;
        this._p3 = _p3;
    }
    Object.defineProperty(TroisPoint.prototype, "a1", {
        //getters et setters
        get: function () { return this._p1; },
        set: function (value) { this._p1 = value; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(TroisPoint.prototype, "b2", {
        get: function () { return this._p2; },
        set: function (value) { this._p2 = value; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(TroisPoint.prototype, "c3", {
        get: function () { return this._p3; },
        set: function (value) { this._p3 = value; },
        enumerable: false,
        configurable: true
    });
    //methode tester l'alignement 
    TroisPoint.prototype.testalignement = function () {
        var AB = this._p1.calculateDistance(this._p2); // calcul distance entre p1 et p2
        var AC = this._p1.calculateDistance(this._p3); // calcul distance entre p1 et p3
        var BC = this._p2.calculateDistance(this._p3); // calcul distance entre p2 et p3
        return (Math.abs(AB - (AC + BC)) < 0.001 ||
            Math.abs(AC - (AB + BC)) < 0.001 ||
            Math.abs(BC - (AC + AB)) < 0.001 //0.001 parce que il peut y avoir des erreurs d'arrondis je crois 
        );
    };
    // voir si ABC est isocele 
    TroisPoint.prototype.testisocele = function () {
        var AB = this._p1.calculateDistance(this._p2); // calcul distance entre p1 et p2
        var AC = this._p1.calculateDistance(this._p3); // calcul distance entre p1 et p3
        var BC = this._p2.calculateDistance(this._p3); // calcul distance entre p2 et p3
        return (Math.abs(AB - AC) < 0.001) || (Math.abs(AB - BC) < 0.001) || (Math.abs(AC - BC) < 0.001);
    };
    TroisPoint.prototype.afficher = function () {
        return "Premier: ".concat(this._p1.afficher(), ", Deuxi\u00E8me: ").concat(this._p2.afficher(), ", Troisi\u00E8me: ").concat(this._p3.afficher());
    };
    return TroisPoint;
}());
exports.TroisPoint = TroisPoint;
