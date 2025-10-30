window.onload = function () {

    let palos = ["♦", "♥", "♠", "♣"];

    function randomPalosIndex(palosArray) {
        let indexRandomPalos = Math.floor(Math.random() * palosArray.length);
        return indexRandomPalos
    }

    let indexRandomPalosGenerated = randomPalosIndex(palos);

    let paloRandomGenerated = palos[indexRandomPalosGenerated];

    let cardValues = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "K", "Q", "J", "A"]

    function randomCardValuesIndex(cardValuesArray) {
        let indexRandomCardValues = Math.floor(Math.random() * cardValuesArray.length);
        return indexRandomCardValues
    }

    let indexRandomCardValuesGenerated = randomCardValuesIndex(cardValues);

    let cardValuesGenerated = cardValues[indexRandomCardValuesGenerated];

    let getTopFigure = document.getElementById("topFigure");

    let addTopFigureElement = document.createTextNode(paloRandomGenerated);

    if (paloRandomGenerated == "♥") {
        getTopFigure.style.color = "red";
    } else {
        getTopFigure.style.color = "black";
    }

    getTopFigure.appendChild(addTopFigureElement);


    let getCenterValue = document.getElementById("centerValue");

    let addCenterElement = document.createTextNode(cardValuesGenerated);

    getCenterValue.appendChild(addCenterElement);

    let getBottomFigure = document.getElementById("bottomFigure");

    if (paloRandomGenerated == "♥") {
        getBottomFigure.style.color = "red";
    } else {
        getBottomFigure.style.color = "black";
    }

    let addBottomElement = document.createTextNode(paloRandomGenerated);

    getBottomFigure.appendChild(addBottomElement);

    let getCard = document.getElementById("cardContainer");

    let cardColorSelect = document.getElementById("selectColorCard");
    cardColorSelect.addEventListener("change", () => {
        getCard.style.background = cardColorSelect.value;
    })


    let getButton = document.getElementById("buttonGenerateCard");
    getButton.addEventListener("click", () => {
        window.location.reload();
    })

};

