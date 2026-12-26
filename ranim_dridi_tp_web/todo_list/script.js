
let input = document.getElementById("taskInput");
let button = document.getElementById("addBtn");
let list = document.getElementById("taskList");
let count = document.getElementById("count");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function afficher() {
    list.innerHTML = "";

    let restantes = 0;

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");
        let nom = document.createElement("span");

        nom.textContent = task.nom;

        if (task.terminee == true) {
            nom.className = "terminee";
        } else {
            restantes++;
        }

        
        nom.onclick = function() {
            task.terminee = !task.terminee;
            sauvegarder();
            afficher();
        };

        let supprimer = document.createElement("button");
        supprimer.textContent = "Supprimer";

        supprimer.onclick = function() {
            tasks.splice(index, 1);
            sauvegarder();
            afficher();
        };

        li.appendChild(nom);
        li.appendChild(supprimer);

        list.appendChild(li);
    });

    count.textContent = restantes + " tâches restantes";
}

function ajouter() {

    let nom = input.value.trim();

    if (nom == "") {
        alert("Entrez une tâche !");
    } else {
        tasks.push({
            nom: nom,
            terminee: false
        });

        input.value = "";

        sauvegarder();
        afficher();
    }
}

function sauvegarder() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


button.onclick = ajouter;


input.onkeydown = function(event) {
    if (event.key == "Enter") {
        ajouter();
    }
}

afficher();
