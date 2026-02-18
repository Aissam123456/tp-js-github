function infosEtudiant(nom, note) {
    let resultat;

    // Vérification de la condition
    if (note >= 10) {
        resultat = "Admis";
    } else {
        resultat = "Ajourné";
    }

    return `${nom} : ${note}/20 → ${resultat}`;
}

// Test de la fonction
console.log(infosEtudiant("Hiba", 14)); // Affiche : Hiba : 14/20 → Admis
console.log(infosEtudiant("Marc", 8));  // Affiche : Marc : 8/20 → Ajourné