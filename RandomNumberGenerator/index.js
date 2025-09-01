let from = document.getElementById("fromInput");
let to = document.getElementById("toInput");
const button = document.getElementById("roll");
const mylabel = document.getElementById("numberLabel");

let randomNumber;


button.onclick = function(){

let min = Number(from.value);
let max = Number(to.value);

    if(from.value === "" || to.value === ""){
    window.alert("Fill in the blank");
    return;
    }

    else if(from.value > to.value){
        window.alert("From cannot be greater than To. Input another number");
        from.value = "";
        to.value = "";
        return;
    }

    else{
        randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;

        mylabel.textContent = randomNumber;
    }
}