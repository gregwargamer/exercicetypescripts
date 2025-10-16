import { Adresse } from "./Adresses";
import { Personne } from "./Personnes";
import { ListePersonnes } from "./ListePersonnes";

export class Main {
    public static main(): void {
        console.log("démarrage programme ex3");
        const listePersonnes = Main.initialiserListePersonnes();
        
        //test findbynom
        const personneAdam = listePersonnes.findByNom("Adam");
        if (personneAdam) {
            console.log(`Personne trouvée par nom: ${personneAdam.getInfoComplete()}`);
        }

        //test findbycodepostal
        const hasCodePostal = listePersonnes.findByCodePostal("75001");
        console.log(`code postal 75001: ${hasCodePostal ? "Oui" : "Non"}`);

        //test countpersonneville
        const countParis = listePersonnes.countPersonneVille("Paris");
        console.log(`Nombre d'adresses à Paris: ${countParis}`);

        
        listePersonnes.editPersonneNom("Adam", "Jean");
        console.log("modification de Adam vers Jean:");
        listePersonnes.afficherPersonnes();

        //test editPersonneVille
        listePersonnes.editPersonneVille("Maxime", "Marseille");
        console.log("modification ville de Maxime vers Marseille:");
        listePersonnes.afficherPersonnes();

    }

    private static initialiserListePersonnes(): ListePersonnes {
        //creation des adresses
        const adresse1 = new Adresse("123 Rue de la Paix", "Paris", "75001");
        const adresse2 = new Adresse("456 Avenue des Champs", "Lyon", "69001");
        const adresse3 = new Adresse("789 Boulevard Saint-Germain", "Paris", "75006");
        const adresse4 = new Adresse("321 Rue du Commerce", "Marseille", "13001");

        //creation des personnes
        const personne1 = new Personne("Adam", "H", [adresse1.clone(), adresse3.clone()]);
        const personne2 = new Personne("Maxime", "H", [adresse2.clone()]);
        const personne3 = new Personne("Sophie", "F", [adresse4.clone()]);
        const personne4 = new Personne("Marie", "F", [adresse1.clone(), adresse2.clone()]);

        const personnes = [personne1, personne2, personne3, personne4];
        const listePersonnes = new ListePersonnes(personnes);

        console.log("Liste des personnes initialisée:");
        listePersonnes.afficherPersonnes();

        return listePersonnes;
    }
}

Main.main();
