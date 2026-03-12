let terms_definition = [];

function saveTerm(){
    let term = document.getElementById("term");
    let definition = document.getElementById("definition");

    if(term.value.trim() === ""){
        alert("Please fill out the term!")
        return;
    }

    if(definition.value.trim() === ""){
        alert("Please fill out the definition!")
        return;
    }

    let newTerm_definition = {
        term: term.value,
        definition: definition.value
    }

    terms_definition.push(newTerm_definition)

    term.value = ""
    definition.value = ""
}

function generateFlashcards(){
    let grid = document.getElementById("generateFlashcardsOutside");

    if(terms_definition.length === 0){
        grid.innerHTML = "<p>Add at least 1 term first.</p>";
        return;
    }

    grid.innerHTML = "";

    for(let i = 0; i < terms_definition.length; i++) {
        let item = terms_definition[i];

        grid.innerHTML += `
            <div class="flashcard" onclick="flipCard(${i})">
            <div class="flashcardinner" id="card${i}">
            <div class="frontcard">
            <h3>${item.term}</h3>
            <p class="hint">Hint press card to flip over</p>
            </div>
            <div class="backcard">
            <p>${item.definition}</P>
            </div>
            </div>
            </div>
    `
    }
}

function flipCard(index){
    let card = document.getElementById(`card${index}`);
    //if the card is flipped
    if(card.style.transform == "rotateY(180deg)"){
        card.style.transform = "rotateY(0deg)"
    }else{
        card.style.transform = "rotateY(180deg)"
    }

}

function clearAll(){
    terms_definition = [];
    generateFlashcards()
}