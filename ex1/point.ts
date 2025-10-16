export class Point {
  constructor(private _abs: number, private _ord: number) { }

  //getters et setters
  get abs(): number { return this._abs; }
  set abs(value: number) { this._abs = value; }
    
  get ord(): number { return this._ord; }
  set ord(value: number) { this._ord = value; }
  //methode pour calculer la distance entre deux points
calculateDistance(p: Point): number {
    return Math.sqrt(Math.pow(this.abs - p.abs, 2)+Math.pow(this.ord - p.ord, 2));
  } 
  static distance(x1: number, y1: number, x2: number, y2: number): number {
    return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));//calcul distance
  }
//var pour calculer le milieu
CalculerMilieu(p: Point): Point {
   const xm=(this.abs + p.abs) / 2; // calcul milieu x
   const ym=(this.ord + p.ord) / 2; // calcul milieu y
   return new Point(xm, ym); //moyenne de x et y 
  }
  afficher(): string {
    return `(${this.abs}, ${this.ord})`;
  }
}
