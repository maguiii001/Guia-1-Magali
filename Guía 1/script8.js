let secreto=54;

let intentos=8;

function ej8(){

let n=
Number(document.getElementById("juego").value);

if(intentos<=0){

alert("Sin intentos");

return;

}

intentos--;

if(n===secreto){

alert("¡Ganaste!");

return;

}

let dif=
Math.abs(
n-secreto
);

if(dif<10){

alert(
"¡Caliente!"
);

}

else{

alert(
"Frío"
);

}

}