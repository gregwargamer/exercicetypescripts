import { Formation } from "./formation";
import { Stagiaire } from "./stagiaire";

export class Main{
    public static main():void{
        //initialisation des donnéees
        console.log("demarrage programme ex2");
        const formation=Main.initialiserFormation();

    }
    private static initialiserFormation():Formation{
        const stagiaire1=new Stagiaire("Adam",[12,15,17]);
        const stagiaire2=new Stagiaire("Maxime",[18,16,19]);
        const stagiaire3=new Stagiaire("Mathieu",[10,13,11]);
        const stagiare4=new Stagiaire("Gregoire",[14,17,15]);
        const stagiaires=[stagiaire1,stagiaire2,stagiaire3,stagiare4];
        const formation=new Formation("typescrypt",90,stagiaires);
        console.log(`la moyenne de la formation est: ${formation.calculerMoyenneFormation().toFixed(2)}`);
        console.log(`le stagiaire avec la meilleure moyenne est: ${formation.getNomMax()}`);
        
        // afficher la note minimale du meilleur stagiaire
        formation.afficherMinMax();
        
        // trouver la moyenne par nom
        formation.trouverMoyenneParNom("Adam");
        formation.trouverMoyenneParNom("Maxime");
        formation.trouverMoyenneParNom("Mathieu");
        formation.trouverMoyenneParNom("Gregoire");
        
        return formation;
        
    }
}
Main.main();