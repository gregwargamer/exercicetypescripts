"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Exercice1 = void 0;
var point_1 = require("./point");
var troispoint_1 = require("./troispoint");
var Exercice1 = /** @class */ (function () {
    function Exercice1() {
    }
    Exercice1.main = function () {
        console.log("Test classe Point");
        this.testerPoint();
        this.testalignement();
        this.testisocele();
    };
    Exercice1.testerPoint = function () {
        //test 1 creation et getters
        var p1 = new point_1.Point(1, 2);
        var p2 = new point_1.Point(4, 6);
        console.log("Point 1: ".concat(p1.afficher()));
        console.log("Point 2: ".concat(p2.afficher()));
        //test 2 setters
        p1.abs = 3;
        p1.ord = 5;
        console.log("Point 1 modifi\u00E9: ".concat(p1.afficher()));
        // test 3 distance entre points
        var distance = p1.calculateDistance(p2);
        console.log("Distance A-B", distance);
        // test 4 methide statque
        var distancestatique = point_1.Point.distance(1, 2, 4, 6);
        console.log("distance statique(1,2) to (4,6):", distancestatique);
        // test 5 milieu entre deux points
        var milieu = p1.CalculerMilieu(p2);
        console.log("Milieu A-B: ".concat(milieu.afficher()));
    };
    Exercice1.testalignement = function () {
        console.log("testalignement");
        //cas 1 aligne
        var troisPointsHorizontal = new troispoint_1.TroisPoint(new point_1.Point(0, 0), new point_1.Point(3, 0), new point_1.Point(6, 0));
        troisPointsHorizontal.testalignement();
        console.log(troisPointsHorizontal.afficher());
        console.log("aligné (horizontal):", troisPointsHorizontal.testalignement());
        //cas 2 points aligne vertical
        var pointsalignes = new troispoint_1.TroisPoint(new point_1.Point(0, 0), new point_1.Point(0, 3), new point_1.Point(0, 6));
        console.log(pointsalignes.afficher());
        console.log("aligné (vertical):", pointsalignes.testalignement());
    };
    Exercice1.testisocele = function () {
        console.log("testisocele");
        //cas 1 isocele
        var troisPointsIsocele = new troispoint_1.TroisPoint(new point_1.Point(0, 0), new point_1.Point(4, 0), new point_1.Point(2, 0));
        troisPointsIsocele.testisocele();
        console.log(troisPointsIsocele.afficher());
        console.log("isocèle :", troisPointsIsocele.testisocele());
        //const troisPointsIsocele = new TroisPoint(new Point(0, 0), new Point(5, 0), new Point(5, 0));
        //troisPointsIsocele.testisocele();
        //console.log(troisPointsIsocele.afficher());
        //console.log("isocèle :", troisPointsIsocele.testisocele());
        //cas 2 pas isocele
        var troisPointsPasIsocele = new troispoint_1.TroisPoint(new point_1.Point(5, 0), new point_1.Point(4, 0), new point_1.Point(5, 0));
        console.log(troisPointsPasIsocele.afficher());
        console.log("pas isocèle :", troisPointsPasIsocele.testisocele());
        //const troisPointsPasIsocele = new TroisPoint(new Point(5, 0), new Point(5, 0), new Point(3, 3));
        //console.log(troisPointsPasIsocele.afficher());
        //console.log("pas isocèle :", troisPointsPasIsocele.testisocele());
    };
    return Exercice1;
}());
exports.Exercice1 = Exercice1;
Exercice1.main();
