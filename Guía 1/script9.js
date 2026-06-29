let total=0;

function ej9(){

let peso=
Number(document.getElementById("peso").value);

if(total+peso>1500){

alert(
"Supera 1500kg"
);

return;

}

total+=peso;

if(total===1500){

alert(
"Camión completo"
);

}

else{

alert(

"Peso actual: "

+

total

+

"kg"

);

}

}