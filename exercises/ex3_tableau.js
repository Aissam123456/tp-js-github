// 1. Création du tableau
const notes = [12, 8, 15, 10, 7]; //

let somme = 0;
let meilleureNote = notes[0];
let nombreAdmis = 0;

// On parcourt le tableau pour effectuer les calculs
for (let i = 0; i < notes.length; i++) {
    const noteActuelle = notes[i];

    // Calcul de la somme pour la moyenne
    somme += noteActuelle;

    // Recherche de la meilleure note
    if (noteActuelle > meilleureNote) {
        meilleureNote = noteActuelle;
    }

    // Comptage des notes >= 10
    if (noteActuelle >= 10) {
        nombreAdmis++;
    }
}

// 2. Calcul final de la moyenne
const moyenne = somme / notes.length;

// 3. Affichage du résumé
console.log("--- RÉSUMÉ DES NOTES ---");
console.log(`Moyenne de la classe : ${moyenne}/20`); 
console.log(`Meilleure note : ${meilleureNote}/20`);  
console.log(`Nombre d'élèves admis : ${nombreAdmis}`);