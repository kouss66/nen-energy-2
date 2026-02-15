let gridValues = [];
let hunterPos = { i: 0, j: 0 };

// Générer une grille aléatoire
function generateRandomGrid() {
    const rows = parseInt(document.getElementById('rows').value);
    const cols = parseInt(document.getElementById('cols').value);

    // Remplir la grille avec des nombres aléatoires entre 1 et 99
    gridValues = Array(rows).fill().map(() =>
        Array(cols).fill().map(() => Math.floor(Math.random() * 99) + 1)
    );

    drawTable(rows, cols);

    // Afficher les valeurs dans la grille et placer le Hunter
    const table = document.getElementById('grid-table');
    for (let i=0;i<rows;i++)
        for (let j=0;j<cols;j++)
            table.rows[i].cells[j].textContent = gridValues[i][j];

    // Placer le Hunter en haut à gauche
    hunterPos = { i: 0, j: 0 };
    table.rows[0].cells[0].classList.add('hunter');
    document.getElementById('result').textContent = 'Utilise les flèches pour déplacer le Hunter';
}

// Dessiner le tableau HTML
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
}

// Déplacement du Hunter avec les flèches
document.addEventListener('keydown', (e) => {
    const table = document.getElementById('grid-table');
    if (!table.rows.length) return;

    let { i, j } = hunterPos;
    let nextI = i;
    let nextJ = j;

    if (e.key === 'ArrowRight') nextJ++;
    else if (e.key === 'ArrowLeft') nextJ--;
    else if (e.key === 'ArrowDown') nextI++;
    else if (e.key === 'ArrowUp') nextI--;
    else return;

    // Vérifier limites de la grille
    if (nextI < 0 || nextI >= gridValues.length || nextJ < 0 || nextJ >= gridValues[0].length) return;

    // Vérifier la règle Nen Flow
    if (gridValues[nextI][nextJ] > gridValues[i][j]) {
        // Déplacer Hunter
        table.rows[i].cells[j].classList.remove('hunter');
        table.rows[i].cells[j].classList.add('path'); // marquer le chemin

        hunterPos = { i: nextI, j: nextJ };
        table.rows[nextI].cells[nextJ].classList.add('hunter');

        // Vérifier si atteint la case bas droite
        if (nextI === gridValues.length - 1 && nextJ === gridValues[0].length - 1) {
            document.getElementById('result').textContent = '🎉 Bravo ! Hunter a atteint le bas droit.';
        } else {
            document.getElementById('result').textContent = 'Hunter se déplace...';
        }
    } else {
        document.getElementById('result').textContent = 'Impossible : la valeur doit être supérieure à la case précédente.';
    }
});
