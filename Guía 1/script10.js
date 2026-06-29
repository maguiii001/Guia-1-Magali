let subtotal=0;

function ej10(){

let precio=
Number(document.getElementById("precio").value);

let tipo=
document.getElementById("cliente").value;

if(precio<0){

let descuento=0;

if(subtotal>20000){

descuento+=subtotal*0.10;

}

let total=
subtotal-descuento;

if(tipo==="Jubilado"){

descuento+=
total*0.15;

total=
total-
(total*0.15);

}

alert(

"Subtotal: $"

+

subtotal

+

"\nDescuento: $"

+

descuento.toFixed(2)

+

"\nTotal Final: $"

+

total.toFixed(2)

);

return;

}

subtotal+=precio;

}