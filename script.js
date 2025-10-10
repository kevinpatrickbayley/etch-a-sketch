let gridBlockAmount = 900;
const etchGrid = document.getElementById("etchGrid");
const resetButton = document.getElementById("resetButton");

function getRandomHexColor(){
    const randomColorNumber = Math.floor(Math.random() * 16777215);
    let hexColor = randomColorNumber.toString(16);
    while (hexColor.length < 6){
        hexColor = "0" + hexColor
    }
    return "#" + hexColor;
}

function printGrid(){
    for(let i=0;i<gridBlockAmount;i++){
        const div = document.createElement("div");
        div.classList.add("etchGridBlock");
        //gives each block the coloring ability with a ranom color
        const randomColor = getRandomHexColor();
        div.style.opacity = 0;
        div.style.backgroundColor = randomColor;
        div.addEventListener('mouseenter', () => {
            const current = parseFloat(getComputedStyle(div).opacity) || 0; 
            const next = Math.min(current + 0.1, 1);                       
            div.style.opacity = String(next);
        });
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

resetButton.addEventListener('click', clearGrid);