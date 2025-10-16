import { Point } from "./point";
export class TroisPoint {
    constructor(private _p1: Point, private _p2: Point, private _p3: Point) {
    }
     //getters et setters
     get a1(): Point { return this._p1; }
     set a1(value: Point) { this._p1 = value; }
       
     get b2(): Point { return this._p2; }
     set b2(value: Point) { this._p2 = value; }

     get c3(): Point { return this._p3; }
     set c3(value: Point) { this._p3 = value; }
     //methode tester l'alignement 
     public testalignement(): boolean {
        const AB = this._p1.calculateDistance(this._p2);// calcul distance entre p1 et p2
        const AC = this._p1.calculateDistance(this._p3);// calcul distance entre p1 et p3
        const BC = this._p2.calculateDistance(this._p3);// calcul distance entre p2 et p3
        return (
          Math.abs(AB - (AC + BC)) < 0.001 ||
          Math.abs(AC - (AB + BC)) < 0.001 || 
          Math.abs(BC - (AC + AB)) < 0.001 //0.001 parce que il peut y avoir des erreurs d'arrondis je crois 
        );
     }
     // voir si ABC est isocele 
        public testisocele(): boolean {
            const AB = this._p1.calculateDistance(this._p2);// calcul distance entre p1 et p2
            const AC = this._p1.calculateDistance(this._p3);// calcul distance entre p1 et p3
            const BC = this._p2.calculateDistance(this._p3);// calcul distance entre p2 et p3
            return (Math.abs(AB-AC)<0.001) || (Math.abs(AB-BC)<0.001) || (Math.abs(AC-BC)<0.001);
         }
        afficher(): string {
           return `Premier: ${this._p1.afficher()}, Deuxième: ${this._p2.afficher()}, Troisième: ${this._p3.afficher()}`;
         }
        }