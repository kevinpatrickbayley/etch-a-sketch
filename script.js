let gridBlockAmount = 16;

const etchGrid = document.getElementById("etchGrid")

for(i=0,i<gridBlockAmount;i++;){
    const div = document.createElement("div");
    div.classList.add("etchGridBlock");
    etchGrid.appendChild(div);
}