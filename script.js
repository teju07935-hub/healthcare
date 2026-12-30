const display=document.getElementById('display');
function AppendToDisplay(value){
    display.value+=value;
}
function appendToResult(value){
     display.value+=value;
}
function calculateResult(value){
    display.value=eval(display.value);
}
function reset(value){
    display.value="" ;
}
function clearResult(value){
    display.value=display.value.slice(0,-1);
}