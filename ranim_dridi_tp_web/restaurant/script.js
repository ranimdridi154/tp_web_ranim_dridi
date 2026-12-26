
let hamburger = document.getElementById("hamburger");
let navLinks = document.getElementById("navLinks");

hamburger.onclick = function() {
    navLinks.classList.toggle("active");
};

let form = document.getElementById("reservationForm");

form.onsubmit = function(event) {
    event.preventDefault();

    let nom = document.getElementById("nom").value;
    let date = document.getElementById("date").value;
    let personnes = document.getElementById("personnes").value;
    let message = document.getElementById("message");

    if (nom == "" || date == "" || personnes == "") {
        message.innerHTML = "Veuillez remplir tous les champs.";
    }
    else if (personnes < 1 || personnes > 10) {
        message.innerHTML = "Choisissez entre 1 et 10 personnes.";
    }
    else {
        message.innerHTML = "Votre réservation est enregistrée. Merci " + nom + " !";
        form.reset();
    }
};
