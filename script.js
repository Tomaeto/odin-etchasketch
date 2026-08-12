function makeGrid(gridSize) {
    const container = document.getElementById("flex-container");
    container.innerText = '';
    for (i = 0; i < gridSize; i++) {
        let row = document.createElement("div");
        for (j = 0; j < gridSize; j++) {
            let cell = document.createElement("div");
            cell.addEventListener('mouseover', () => {
                cell.style.backgroundColor = 'black';
            })
            row.appendChild(cell).className = "cell";
        }
        container.appendChild(row).className = "row";
    }

}

function updateGrid() {
    let newSize = parseInt(window.prompt("Enter new grid length/width (max 100)"));
    if (isNaN(newSize) || newSize > 100 || newSize < 1){
        alert("Invalid entry");
        return;
    }
    const display = document.getElementById("size-display");
    display.innerText = "Current Size: " + newSize + "x" + newSize;
    makeGrid(newSize);
}

function clearGrid() {
    let cells = document.querySelectorAll(".cell");
    cells.forEach((cell) => {
        cell.style.backgroundColor = 'white';
    });
}

const changeBtn = document.getElementById("changeBtn");
changeBtn.addEventListener('click', () => updateGrid());
const clearBtn = document.getElementById("clearBtn");
clearBtn.addEventListener('click', () => clearGrid());

makeGrid(16);

