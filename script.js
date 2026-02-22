function checkLifeStage(age) {
    if (age >= 0 && age <= 6) {
        return "Бала";
    } else if (age >= 7 && age <= 17) {
        return "Өспүрүм";
    } else if (age >= 18 && age <= 59) {
        return "Чоң адам";
    } else if (age >= 60) {
        return "Карылар";
    } else {
        return "Туура эмес сан";
    }
}

function checkLife() {
    let age = document.getElementById("age").value;
    document.getElementById("lifeResult").textContent = checkLifeStage(age);
}

// Тапшырма 2
function isEven(number) {
    if (number % 2 === 0) {
        return "Жуп сан";
    } else {
        return "Так сан";
    }
}

function checkEven() {
    let number = document.getElementById("number").value;
    document.getElementById("evenResult").textContent = isEven(number);
}