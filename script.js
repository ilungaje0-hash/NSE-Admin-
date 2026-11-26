// ==================================
// NSE ADMINISTRATION
// GESTION DES PROJETS
// ==================================

const projectArea = document.querySelector(".projects");

let projects = JSON.parse(
  localStorage.getItem("nse_projects") || "[]"
);

// Créer l'espace de gestion
projectArea.innerHTML = `
  <h2>Gestion des projets NSE</h2>
  <p>Enregistrez et suivez vos initiatives.</p>

  <form id="projectForm">
    <input id="projectName"
      placeholder="Nom du projet" required>

    <textarea id="projectDescription"
      placeholder="Description et objectifs"
      required></textarea>

    <input id="projectDate" type="date">

    <button type="submit">+ Ajouter un projet</button>
  </form>

  <h3>Liste des projets</h3>
  <div id="projectList"></div>
`;

// Enregistrer les données
function saveProjects() {
  localStorage.setItem(
    "nse_projects",
    JSON.stringify(projects)
  );
}

// Créer un élément texte
function makeText(tag, value) {
  const element = document.createElement(tag);
  element.textContent = value;
  return element;
}

// Afficher les projets
function displayProjects() {
  const list = document.getElementById("projectList");
  list.innerHTML = "";

  if (projects.length === 0) {
    list.appendChild(
      makeText("p", "Aucun projet enregistré.")
    );
  }

  projects.forEach((project, index) => {
    const card = document.createElement("div");

    card.style.cssText =
      "background:#f4f6fb;padding:18px;" +
      "border-radius:12px;margin-top:12px;";

    card.appendChild(makeText("h3", project.name));
    card.appendChild(
      makeText("p", project.description)
    );
    card.appendChild(
      makeText("p", "Date : " + (project.date || "À définir"))
    );
    card.appendChild(
      makeText("p", "Statut : " + project.status)
    );

    // Bouton modifier
    const edit = makeText("button", "Modifier");

    edit.onclick = function() {
      const newName = prompt(
        "Nouveau nom :", project.name
      );

      if (newName && newName.trim()) {
        projects[index].name = newName.trim();

        const newDescription = prompt(
          "Nouvelle description :",
          project.description
        );

        if (newDescription !== null) {
          projects[index].description =
            newDescription;
        }

        saveProjects();
        displayProjects();
      }
    };

    card.appendChild(edit);

    // Bouton terminer
    if (project.status !== "Terminé") {
      const finish = makeText(
        "button", "Terminer"
      );

      finish.onclick = function() {
        projects[index].status = "Terminé";
        saveProjects();
        displayProjects();
      };

      card.appendChild(finish);
    }

    // Bouton supprimer
    const remove = makeText(
      "button", "Supprimer"
    );

    remove.onclick = function() {
      if (confirm("Supprimer ce projet ?")) {
        projects.splice(index, 1);
        saveProjects();
        displayProjects();
      }
    };

    card.appendChild(remove);
    list.appendChild(card);
  });

  updateStatistics();
}

// Ajouter un projet
document.getElementById("projectForm")
.addEventListener("submit", function(event) {

  event.preventDefault();

  const project = {
    name: document.getElementById("projectName").value.trim(),
    description: document.getElementById("projectDescription").value.trim(),
    date: document.getElementById("projectDate").value,
    status: "En cours"
  };

  projects.push(project);

  saveProjects();
  displayProjects();

  this.reset();

  alert("Projet NSE enregistré avec succès !");
});

// Mettre à jour les statistiques
function updateStatistics() {
  const numbers = document.querySelectorAll(
    ".stat-card strong"
  );

  if (numbers.length >= 1) {
    numbers[0].textContent = projects.length;
  }

  if (numbers.length >= 2) {
    numbers[1].textContent = "--";
  }
}

// Navigation du menu
const menuButtons = document.querySelectorAll(
  ".nav-link"
);

menuButtons.forEach((button, index) => {
  button.addEventListener("click", function() {

    menuButtons.forEach(item =>
      item.classList.remove("active")
    );

    this.classList.add("active");

    if (index === 0) {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }

    if (index === 1) {
      projectArea.scrollIntoView({
        behavior: "smooth"
      });
    }

    if (index > 1) {
      alert(
        "Ce module NSE sera développé dans une prochaine étape."
      );
    }
  });
});

// Initialisation
displayProjects();

console.log("NSE Administration est opérationnel !");