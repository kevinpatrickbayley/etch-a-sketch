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
}

document.addEventListener('DOMContentLoaded', printGrid);

const resetButton = document.getElementById("resetButton");

resetButton.addEventListener('click', clearGrid);