let gridValues = [];

function createGrid() {
    const rows = parseInt(document.getElementById('rows').value);
    const cols = parseInt(document.getElementById('cols').value);
    const container = document.getElementById('grid-inputs');
    container.innerHTML = '';

    gridValues = Array(rows).fill().map(() => Array(cols).fill(0));

    for (let i = 0; i < rows; i++) {
        const input = document.createElement('input');
        input.id = 'row-' + i;
        input.placeholder = `Ligne ${i+1} : séparez les nombres par espace`;
        container.appendChild(input);
        container.appendChild(document.createElement('br'));
    }

    drawTable(rows, cols);
}

function drawTable(rows, cols) {
    const table = document.getElementById('grid-table');
    table.innerHTML = '';
    for (let i = 0; i < rows; i++) {
        const tr = document.createElement('tr');
        for (let j = 0; j < cols; j++) {
            const td = document.createElement('td');
            td.textContent = '';
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }

    // Placer le Hunter dans la première cellule initialement
    table.rows[0].cells[0].textContent = "🧍";
}

function findNenFlow() {
    const rows = parseInt(document.getElementById('rows').value);
    const cols = parseInt(document.getElementById('cols').value);

    // Lire les valeurs de la grille
    for (let i = 0; i < rows; i++) {
        const line = document.getElementById('row-' + i).value.trim().split(/\s+/);
        if (line.length !== cols) {
            alert(`Erreur : la ligne ${i+1} doit contenir ${cols} nombres.`);
            return;
        }
        gridValues[i] = line.map(Number);
    }

    const path = [];
    function dfs(i,j,lastEnergy) {
        const current = gridValues[i][j];
        if (current <= lastEnergy) return false;
        path.push([i,j]);
        if (i===rows-1 && j===cols-1) return true;
        if (j+1<cols && dfs(i,j+1,current)) return true;
        if (i+1<rows && dfs(i+1,j,current)) return true;
        path.pop();
        return false;
    }

    const table = document.getElementById('grid-table');
    for (let i = 0; i < rows; i++)
        for (let j = 0; j < cols; j++)
            table.rows[i].cells[j].classList.remove('path');

    // Remplir les nombres dans la table
    for (let i=0;i<rows;i++)
        for (let j=0;j<cols;j++)
            table.rows[i].cells[j].textContent = gridValues[i][j];

    const resultText = document.getElementById('result');

    if (dfs(0,0,0)) {
        path.forEach(([i,j]) => table.rows[i].cells[j].classList.add('path'));
        resultText.textContent = 'Chemin Nen Flow trouvé !';
        animateHunter(path);
    } else {
        resultText.textContent = "Aucun chemin Nen Flow possible.";
    }
}

function animateHunter(path) {
    const table = document.getElementById('grid-table');
    let step = 0;

    function moveStep() {
        if (step > 0) {
            // Remettre la valeur Nen de la cellule précédente
            const [prevI, prevJ] = path[step-1];
            table.rows[prevI].cells[prevJ].textContent = gridValues[prevI][prevJ];
        }

        if (step >= path.length) return;

        const [i,j] = path[step];
        table.rows[i].cells[j].textContent = "🧍"; // Hunter emoji
        step++;
        setTimeout(moveStep, 500); // 0.5s par étape
    }

    moveStep();}


