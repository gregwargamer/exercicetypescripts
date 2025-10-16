import { Adresse } from "./Adresses";

export class Personne {
    private _nom: string;
    private _sexe: string;
    private _adresses: Adresse[];

    //constructeur, sexe H ou F
    constructor(nom: string, sexe: string, adresses: Adresse[] = []) {
        if (sexe !== "H" && sexe !== "F") {
            throw new Error("Le sexe doit être H ou F");
        }
        this._nom = nom;
        this._sexe = sexe;
        this._adresses = adresses;
    }

    //getters et setters
    get nom(): string { return this._nom; }
    set nom(value: string) { this._nom = value; }

    get sexe(): string { return this._sexe; }
    set sexe(value: string) { 
        if (value !== "H" && value !== "F") {
            throw new Error("Le sexe doit être H ou F");
        }
        this._sexe = value; 
    }

    get adresses(): Adresse[] { return this._adresses; }
    set adresses(value: Adresse[]) { this._adresses = value; }

    public getAdresseComplete(): string {
        return this._adresses.map(adresse => adresse.getAdresseComplete()).join(` | `);
    }

    public ajouterAdresse(uneAdresse: Adresse): void {
        this._adresses.push(uneAdresse);
    }

    public getInfoComplete(): string {
        return `${this._nom}, ${this._sexe}, ${this._adresses.map(adresse => adresse.getAdresseComplete()).join(` | `)}`;
    }
}
