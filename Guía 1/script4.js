let suma=0;

let aptas=0;

let noAptas=0;

function ej4(){

let l=
Number(document.getElementById("pieza").value);

if(l===0){

let prom=0;

if(aptas>0){

prom=suma/aptas;

}

alert(

"Promedio aptas: "

+

prom.toFixed(2)

+

"\nNo aptas: "

+

noAptas

);

return;

}

if(l>=25&&l<=30){

suma+=l;

aptas++;

}

else{

noAptas++;

}

}