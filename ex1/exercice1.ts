import { Point } from "./point";
import { TroisPoint } from "./troispoint";

export class Exercice1 {
    static main(): void {
        console.log("Test classe Point");
        this.testerPoint();
        this.testalignement();
        this.testisocele();
    }

    static testerPoint(): void {
        //test 1 creation et getters
        const p1 = new Point(1, 2);
        const p2 = new Point(4, 6);
        console.log(`Point 1: ${p1.afficher()}`);
        console.log(`Point 2: ${p2.afficher()}`);
        //test 2 setters
        p1.abs = 3;
        p1.ord = 5;
        console.log(`Point 1 modifié: ${p1.afficher()}`);
        // test 3 distance entre points
        const distance = p1.calculateDistance(p2);
        console.log("Distance A-B", distance);
        // test 4 methide statque
        const distancestatique=Point.distance(1,2,4,6);
        console.log("distance statique(1,2) to (4,6):",distancestatique);
        // test 5 milieu entre deux points
        const milieu = p1.CalculerMilieu(p2);
        console.log(`Milieu A-B: ${milieu.afficher()}`);
    }
    static testalignement(): void {
        console.log("testalignement");
        //cas 1 aligne
        const troisPointsHorizontal = new TroisPoint(new Point(0, 0), new Point(3, 0), new Point(6, 0));
        troisPointsHorizontal.testalignement();
        console.log(troisPointsHorizontal.afficher());
        console.log("aligné (horizontal):", troisPointsHorizontal.testalignement());
        //cas 2 points aligne vertical
        const pointsalignes = new TroisPoint(new Point(0, 0), new Point(0, 3), new Point(0, 6));
        console.log(pointsalignes.afficher());
        console.log("aligné (vertical):", pointsalignes.testalignement());
    }
    static testisocele(): void {
        console.log("testisocele");
        //cas 1 isocele
        const troisPointsIsocele = new TroisPoint(new Point(0, 0), new Point(4, 0), new Point(2, 0));
        troisPointsIsocele.testisocele();
        console.log(troisPointsIsocele.afficher());
        console.log("isocèle :", troisPointsIsocele.testisocele());
        //const troisPointsIsocele = new TroisPoint(new Point(0, 0), new Point(5, 0), new Point(5, 0));
        //troisPointsIsocele.testisocele();
        //console.log(troisPointsIsocele.afficher());
        //console.log("isocèle :", troisPointsIsocele.testisocele());

        //cas 2 pas isocele
        const troisPointsPasIsocele = new TroisPoint(new Point(5, 0), new Point(4, 0), new Point(5, 0));
        console.log(troisPointsPasIsocele.afficher());
        console.log("pas isocèle :", troisPointsPasIsocele.testisocele());
        //const troisPointsPasIsocele = new TroisPoint(new Point(5, 0), new Point(5, 0), new Point(3, 3));
        //console.log(troisPointsPasIsocele.afficher());
        //console.log("pas isocèle :", troisPointsPasIsocele.testisocele());
    }
        
}
Exercice1.main();
