
function Signal(Symbol){
    if(Symbol=="red"){
        return "stop";
    }
    else if(Symbol=="yellow"){
        return "Wait";
    }
    else{
        return "Go";
    }
}
console.log(Signal("red")); 