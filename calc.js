const display=document.querySelector("#display");

const appendValue=(value)=>{
    display.value += value;
};

const clearDisplay = () =>{
    display.value="";
};
const deleteLast = () =>{
    display.value =display.value.slice(0,-1);
};
 
const calculate = () =>{
    try{
        display.value = 
        eval(display.value);
    }catch(error){
        display.value = "Error";
    }
};

document.addEventListener("keydown",(event)=>{
    const key = event.key;
    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "." ||
        key === "%" 
    )

{ 
    appendValue(key);
}
else if(key === "enter"){
    event.preventDefault();
    calculate();
}
else if(key === "backspace"){
    deleteLast();
}
else if(key === "escape"){
    clearDisplay();
}
    });

