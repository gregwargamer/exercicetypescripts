"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Point = void 0;
var Point = /** @class */ (function () {
    function Point(_abs, _ord) {
        this._abs = _abs;
        this._ord = _ord;
    }
    Object.defineProperty(Point.prototype, "abs", {
        //getters et setters
        get: function () { return this._abs; },
        set: function (value) { this._abs = value; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Point.prototype, "ord", {
        get: function () { return this._ord; },
        set: function (value) { this._ord = value; },
        enumerable: false,
        configurable: true
    });
    //methode pour calculer la distance entre deux points
    Point.prototype.calculateDistance = function (p) {
        return Math.sqrt(Math.pow(this.abs - p.abs, 2) + Math.pow(this.ord - p.ord, 2));
    };
    Point.distance = function (x1, y1, x2, y2) {
        return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2)); //calcul distance
    };
    //var pour calculer le milieu
    Point.prototype.CalculerMilieu = function (p) {
        var xm = (this.abs + p.abs) / 2; // calcul milieu x
        var ym = (this.ord + p.ord) / 2; // calcul milieu y
        return new Point(xm, ym); //moyenne de x et y 
    };
    Point.prototype.afficher = function () {
        return "(".concat(this.abs, ", ").concat(this.ord, ")");
    };
    return Point;
}());
exports.Point = Point;
