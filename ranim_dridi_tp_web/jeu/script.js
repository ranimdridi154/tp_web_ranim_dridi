

let scoreJoueur = document.getElementById("scoreJoueur");
let scoreOrdinateur = document.getElementById("scoreOrdinateur");
let resultat = document.getElementById("resultat");
let listeHistorique = document.getElementById("listeHistorique");


let joueur = 0;
let ordinateur = 0;


function jouer(choixJoueur) {

    if (joueur >= 5 || ordinateur >= 5) {
        return;
    }

    
    let choix = ["pierre", "feuille", "ciseaux"];

    let choixOrdinateur = choix[Math.floor(Math.random() * 3)];

    let message = "";

    
    if (choixJoueur === choixOrdinateur) {

        message = "Égalité !";

    } else if (
        (choixJoueur === "pierre" && choixOrdinateur === "ciseaux") ||
        (choixJoueur === "feuille" && choixOrdinateur === "pierre") ||
        (choixJoueur === "ciseaux" && choixOrdinateur === "feuille")
    ) {

        joueur++;
        message = "Tu as gagné !";

    } else {

        ordinateur++;
        message = "L'ordinateur a gagné !";

    }

    scoreJoueur.textContent = joueur;
    scoreOrdinateur.textContent = ordinateur;

    resultat.textContent =
        "Joueur : " + choixJoueur +
        " | Ordinateur : " + choixOrdinateur +
        " | " + message;

   
    let li = document.createElement("li");

    li.textContent =
        choixJoueur + " contre " +
        choixOrdinateur + " : " + message;

    listeHistorique.appendChild(li);


    if (joueur === 5) {

        resultat.textContent = "🏆 Félicitations ! Tu as gagné la partie !";

    } else if (ordinateur === 5) {

        resultat.textContent = "L'ordinateur a gagné la partie !";

    }
}

function reinitialiser() {

    joueur = 0;
    ordinateur = 0;

    scoreJoueur.textContent = 0;
    scoreOrdinateur.textContent = 0;

    resultat.textContent = "Faites votre choix !";

    listeHistorique.innerHTML = "";

}
