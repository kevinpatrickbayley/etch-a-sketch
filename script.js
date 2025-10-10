let gridBlockAmount = 900;

const etchGrid = document.getElementById("etchGrid")

function printGrid(){
    for(let i=0;i<gridBlockAmount;i++){
        const div = document.createElement("div");
        div.classList.add("etchGridBlock");
        //gives each block the coloring ability
        div.addEventListener('mouseenter', () => {div.style.backgroundColor = 'black';});
        etchGrid.appendChild(div);
    }
}

function clearGrid(){
    etchGrid.replaceChildren();
    const perSide = Number(window.prompt(
    "How many squares per side for the new grid?\n(Between 1 and 100)",
    "30"
    ));
    if (!Number.isFinite(perSide) || perSide <= 0 || perSide > 100) return;
    etchGrid.style.setProperty('--columns', perSide);
    gridBlockAmount = perSide * perSide;
    printGrid();
    
}

document.addEventListener('DOMContentLoaded', printGrid);

const resetButton = document.getElementById("resetButton");

resetButton.addEventListener('click', clearGrid);