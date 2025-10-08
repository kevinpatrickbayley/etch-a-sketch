let gridBlockAmount = 900;

const etchGrid = document.getElementById("etchGrid")

function printGrid(){
    for(let i=0;i<gridBlockAmount;i++){
        const div = document.createElement("div");
        div.classList.add("etchGridBlock");
        etchGrid.appendChild(div);
    }
}

document.addEventListener('DOMContentLoaded', printGrid);