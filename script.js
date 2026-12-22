
function highlightImage() {
    console.log("Image highlighted");
}

function removeHighlight() {
    console.log("Highlight removed");
}

function addTabIndex() {
    console.log("Adding tabindex to images");

    let figures = document.querySelectorAll("figure");

    for (let i = 0; i < figures.length; i++) {
        figures[i].setAttribute("tabindex", "0");
    }
}

function addListeners() {
    let figures = document.querySelectorAll("figure");

    for (let i = 0; i < figures.length; i++) {

        figures[i].addEventListener("mouseover", highlightImage);
        figures[i].addEventListener("mouseleave", removeHighlight);

        figures[i].addEventListener("focus", highlightImage);
        figures[i].addEventListener("blur", removeHighlight);

    }
}

window.addEventListener("load", function() {
    addTabIndex();
    addListeners();
});
