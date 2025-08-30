// ===== CONFIGURATION =====
const DEFAULT_COLUMNS = 3;
const DEFAULT_ROWS = 3;
const maxTables = 4;
let tableCount = 0;
const container = document.getElementById("tablesContainer");
const mainBtn = document.getElementById("mainBtn");

// Création d'un tableau
function createTable() {
  if (tableCount >= maxTables) {
    alert("Nombre maximum de tableaux atteint !");
    return;
  }

  tableCount++;

  let tableWrapper = document.createElement("div");
  tableWrapper.className = "table-wrapper";

  // ID pour revenir au premier tableau
  if (tableCount === 1) tableWrapper.id = "firstTable";

  let table = document.createElement("table");
  let header = table.insertRow();

  // Définition des colonnes selon le tableau
  let headers;
  let data;
  if (tableCount === 1) {
    headers = ["Nom", "Âge", "Ville"];
    data = [
      ["Vital", "23", "Yamoussoukro"],
      ["Marie", "21", "Abidjan"],
      ["Jean", "25", "Bouaké"]
    ];
  } else if (tableCount === 2) {
    headers = ["Produit", "Prix (XAF)", "Quantité"];
    data = [
      ["Mangue", "500", "10"],
      ["Ananas", "800", "5"],
      ["Banane", "300", "20"]
    ];
  } else if (tableCount === 3) {
    headers = ["Pays", "Capitale", "Population (millions)"];
    data = [
      ["Côte d'Ivoire", "Yamoussoukro", "26"],
      ["Ghana", "Accra", "32"],
      ["Sénégal", "Dakar", "17"]
    ];
  } else if (tableCount === 4) {
    headers = ["Matière", "Note CC", "Note Exam"];
    data = [
      ["Math", "15", "18"],
      ["Physique", "12", "14"],
      ["Chimie", "16", "17"]
    ];
  }

  // Création des en-têtes
  headers.forEach(h => {
    let th = document.createElement("th");
    th.textContent = h;
    header.appendChild(th);
  });

  // Colonne Actions
  let thActions = document.createElement("th");
  thActions.textContent = "Actions";
  header.appendChild(thActions);

  // Création des lignes
  data.forEach((rowData, rowIndex) => {
    let row = table.insertRow();
    rowData.forEach(cellData => {
      row.insertCell().textContent = cellData;
    });

    // Boutons A & B
    let actionCell = row.insertCell();
    let btnA = document.createElement("button");
    btnA.textContent = "A";
    btnA.className = "btnAB btnA";
    btnA.onclick = () => alert("Bouton A cliqué sur Ligne " + (rowIndex + 1));
    let btnB = document.createElement("button");
    btnB.textContent = "B";
    btnB.className = "btnAB btnB";
    btnB.onclick = () => alert("Bouton B cliqué sur Ligne " + (rowIndex + 1));
    actionCell.appendChild(btnA);
    actionCell.appendChild(btnB);
  });

  tableWrapper.appendChild(table);

  // Bouton pour tableau suivant (seulement si on n'a pas atteint la limite)
  if (tableCount < maxTables) {
    let nextBtn = document.createElement("button");
    nextBtn.textContent = "Afficher le tableau suivant";
    nextBtn.className = "controlBtn";
    nextBtn.onclick = function() {
      createTable();
      this.disabled = true;
      this.textContent = "Tableau suivant affiché";
    };
    tableWrapper.appendChild(nextBtn);
  }

  container.appendChild(tableWrapper);
}

mainBtn.addEventListener("click", () => {
  createTable();
  mainBtn.style.display = "none";
});