function fizzBuzz(n) {
    // On boucle de 1 jusqu'à n
    for (let i = 1; i <= n; i++) {
        
        // On vérifie d'abord si i est multiple de 3 ET 5 (soit 15)
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        } 
        // Sinon, est-ce un multiple de 3 ?
        else if (i % 3 === 0) {
            console.log("Fizz");
        } 
        // Sinon, est-ce un multiple de 5 ?
        else if (i % 5 === 0) {
            console.log("Buzz");
        } 
        // Sinon, on affiche juste le nombre
        else {
            console.log(i);
        }
    }
}

// Test de la fonction
fizzBuzz(20);