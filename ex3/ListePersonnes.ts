import { Personne } from "./Personnes";
export class ListePersonnes {
    private _personnes: Personne[];

    constructor(personnes: Personne[]) {
        this._personnes = personnes;
    }

    public get personnes(): Personne[] {
        return this._personnes;
    }
    public ajouterPersonne(unePersonne: Personne): void {
        this._personnes.push(unePersonne);
    }
    public afficherPersonne(unePersonne: Personne): void {
        console.log(unePersonne.getInfoComplete());
    }
    public afficherPersonnes(): void {
        this._personnes.forEach(personne => {
            console.log(personne.getInfoComplete());
        });
    }
    //3
    public findByNom (nom: string): Personne | null {
        return this._personnes.find(personne => personne.nom === nom) || null;
    }
    //4
    public findByCodePostal (codePostal: string): boolean {
        return this._personnes.some(personne => 
            personne.adresses.some(adresse => adresse.codePostal === codePostal)
        );
    }
    //5
    public countPersonneVille(ville: string): number {
        return this._personnes.filter(personne => 
            personne.adresses.some(adresse => adresse.ville === ville)
        ).length;
    }
    //6
    public editPersonneNom(oldNom: string, newNom: string): void {
        this._personnes.forEach(personne => {
            if (personne.nom === oldNom) {
                personne.nom = newNom;
            }
        });
    }
    //7 modifier la ville d'une personne
    public editPersonneVille(nom: string, newVille: string): void {
        this._personnes.forEach(personne => {
            if (personne.nom === nom) {
                personne.adresses.forEach(adresse => {
                    adresse.ville = newVille;
                });
            }
        });
    }
}