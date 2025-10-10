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
    const blocks = document.getElementsByClassName("etchGridBlock");
    for (const element of blocks){
        element.style.backgroundColor = 'transparent';
    }
    gridBlockAmount = (window.prompt("How many number of squares do you want per side for the new grid?", "30")**2);
    const grid = document.querySelector('.etchGrid'); 
    grid.style.setProperty('--columns', Math.sqrt(gridBlockAmount));
    printGrid();
}

document.addEventListener('DOMContentLoaded', printGrid);

const resetButton = document.getElementById("resetButton");

resetButton.addEventListener('click', clearGrid);