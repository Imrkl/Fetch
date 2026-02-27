const sportSelect = document.getElementById("sportSelect");
const nameInput = document.getElementById("nameInput");
const addBtn = document.getElementById("addBtn");
const teams = {
    football: [],
    basketball: [],
    tennis: [],
    swimming: [],
    cycling: []
};

addBtn.addEventListener("click", function () {

    const selectedSport = sportSelect.value;
    const name = nameInput.value.trim();
    if (selectedSport === "" || name === "") {
        return;
    }
    teams[selectedSport].push(name);
    const card = document.getElementById(selectedSport);
    const ul = card.querySelector("ul");
    const emptyText = card.querySelector(".empty");
    emptyText.style.display = "none";
    const li = document.createElement("li");
    li.textContent = teams[selectedSport].length + ". " + name;

    ul.appendChild(li);
    nameInput.value = "";
});