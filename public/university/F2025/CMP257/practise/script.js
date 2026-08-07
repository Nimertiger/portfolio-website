const form = document.getElementById("form");
const result = document.getElementById("result");
const button = document.getElementById("pr");
const button2 = document.getElementById("shfit");
const res2 = document.getElementById("res2");

let counter = 0;

function validateInput(event){

    event.preventDefault();

    let n1 = document.getElementById("n1").value;
    let n2 = document.getElementById("n2").value;

    let sum = parseInt(n1) + parseInt(n2);

    if(isNaN(sum)){
        result.textContent = "none";
    }else{
        result.textContent = sum;
    }







}

function inc(event){


    event.preventDefault();
    counter++;
    res2.textContent = counter;





}

function stopper(event){

    event.preventDefault();

    if(counter >= 10){
        button.removeEventListener("click", inc);
        console.log("aura");
    }


}


function shifter(event){

    event.preventDefault();
    let text = document.getElementById("shiftit").textContent;

    let arr = text.split(" ");

    let first = arr.shift();
    arr.push(first);
    let newtext =  arr.join(" ");
    document.getElementById("shiftit").textContent = newtext;



}


form.addEventListener("submit", validateInput);
button.addEventListener("click", inc);
button.addEventListener("click", stopper);
button2.addEventListener("click", shifter);
