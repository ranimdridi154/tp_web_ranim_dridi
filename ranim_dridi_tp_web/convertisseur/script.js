
let categorie = document.getElementById("categorie");
let depart = document.getElementById("depart");
let arrivee = document.getElementById("arrivee");
let valeur = document.getElementById("valeur");
let resultat = document.getElementById("resultat");

function changerUnites() {

    depart.innerHTML = "";
    arrivee.innerHTML = "";

    if (categorie.value == "longueur") {
        depart.innerHTML = "<option>m</option><option>km</option><option>cm</option>";
        arrivee.innerHTML = "<option>km</option><option>m</option><option>cm</option>";
    }
    else if (categorie.value == "masse") {
        depart.innerHTML = "<option>kg</option><option>g</option><option>lb</option>";
        arrivee.innerHTML = "<option>g</option><option>kg</option><option>lb</option>";
    }
    else {
        depart.innerHTML = "<option>C</option><option>F</option><option>K</option>";
        arrivee.innerHTML = "<option>F</option><option>C</option><option>K</option>";
    }
}



changerUnites();


document.getElementById("inverser").onclick = function() {
    let temp = depart.value;
    depart.value = arrivee.value;
    arrivee.value = temp;
};


document.getElementById("convertir").onclick = function() {

    let nombre = Number(valeur.value);
    let resultatFinal = 0;

    if (valeur.value == "" || isNaN(nombre)) {
        resultat.innerHTML = "Veuillez entrer une valeur valide.";
    }
    else {

        let d = depart.value;
        let a = arrivee.value;

        if (categorie.value == "longueur") {

            if (d == "m") nombre = nombre;
            else if (d == "km") nombre = nombre * 1000;
            else nombre = nombre / 100;

            if (a == "m") resultatFinal = nombre;
            else if (a == "km") resultatFinal = nombre / 1000;
            else resultatFinal = nombre * 100;
        }

        else if (categorie.value == "masse") {

            if (d == "kg") nombre = nombre;
            else if (d == "g") nombre = nombre / 1000;
            else nombre = nombre * 0.453592;

            if (a == "kg") resultatFinal = nombre;
            else if (a == "g") resultatFinal = nombre * 1000;
            else resultatFinal = nombre / 0.453592;
        }

        else {

            if (d == "C") resultatFinal = nombre;
            else if (d == "F") resultatFinal = (nombre - 32) * 5 / 9;
            else resultatFinal = nombre - 273.15;

            if (a == "F") resultatFinal = resultatFinal * 9 / 5 + 32;
            else if (a == "K") resultatFinal = resultatFinal + 273.15;
        }

        resultat.innerHTML = "Résultat : " + resultatFinal.toFixed(2) + " " + a;
    }
};
