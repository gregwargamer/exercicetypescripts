import { Stagiaire } from "./stagiaire";

export class Formation {
  constructor(
    private intitulé: string,
    private nbrjours: number,
    public stagiaires: Stagiaire[]
  ) {} //pq je dois mettre ca ???

  public get _intitulé(): string {
    return this.intitulé;
  }
  public get _nbrjours(): number {
    return this.nbrjours;
  }
  public get _stagiaires(): Stagiaire[] {
    return this.stagiaires;
  }

  public set _intitulé(value: string) {
    this.intitulé = value;
  }
  public set _nbrjours(value: number) {
    this.nbrjours = value;
  }
  public set _stagiaires(value: Stagiaire[]) {
    this.stagiaires = value;
  }

  calculerMoyenneFormation(): number {
    if (this.stagiaires.length === 0) return 0;
    const sommeMoyennes = this.stagiaires.reduce(
      (sum, stagiaire) => sum + stagiaire.calculerMoyenne(),
      0
    );
    return sommeMoyennes / this.stagiaires.length;
  }

  // trouver l'indice du stagiaire avec la meilleure moyenne
  getIndexMax(): number {
    if (this._stagiaires.length === 0) return -1;
    let meilleureMoyenne = 0;
    let index = -1;
    for (let i = 0; i < this._stagiaires.length; i++) {
      if (this._stagiaires[i].calculerMoyenne() > meilleureMoyenne) {
        meilleureMoyenne = this._stagiaires[i].calculerMoyenne();
        index = i;
      }
    }
    return index;
  }
  //trouver la note minimale d'un stagiaire
  getNoteMinStagiaire(nom: string): number {
    const stagiaire = this._stagiaires.find((s) => s._nom === nom);
    if (stagiaire) {
      return stagiaire.trouverMin();
    }
    return 0; // si il ny a pas de stagiaire
  }

  getNomMax(): string {
    const indexMax = this.getIndexMax();
    if (indexMax !== 0) {
      return this._stagiaires[indexMax]._nom;
    }
    return "Aucun stagiaire dans la formation";
  }

  afficherNomMax(): void {
    const indexMax = this.getIndexMax();
    if (indexMax !== 0) {
      console.log(
        `Le meilleur stagiaire est : ${this._stagiaires[indexMax]._nom}`
      );
    } else {
      console.log("Aucun stagiaire dans la formation");
    }
  }

  afficherMinMax(): void {
    const indexMax = this.getIndexMax();
    if (indexMax !== 0) {
      const stagiaireMax = this._stagiaires[indexMax];
      console.log(
        `La note minimale du meilleur stagiaire est : ${stagiaireMax.trouverMin()}`
      );
    } else {
      console.log("Aucun stagiaire dans la formation");
    }
  }

  trouverMoyenneParNom(nom: string): void {
    //passe le nom en minuscule
    const nomNormalise = nom.toLowerCase();

    //stocker le stagiaire trouvé ou undefined si non trouvé
    let stagiaireTrouve: Stagiaire | undefined = undefined;

    //parcourir la liste, comparer en minuscule et sortir dès qu'on trouve
    for (let i = 0; i < this._stagiaires.length; i++) {
      const nomCourant = this._stagiaires[i]._nom.toLowerCase();
      if (nomCourant === nomNormalise) {
        stagiaireTrouve = this._stagiaires[i];
        break;
      }
    }

    //afficher le résultat
    if (stagiaireTrouve) {
      console.log(`Moyenne pour ${stagiaireTrouve._nom}: ${stagiaireTrouve.calculerMoyenne().toFixed(2)}`);
    } else {
      console.log(`Stagiaire ${nom} non trouvé`);
    }
  }
}