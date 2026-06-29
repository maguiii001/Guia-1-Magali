function ej1(){

let n=
Number(document.getElementById("num1").value);

let impares=[];
let pares=[];

for(let i=n-1;impares.length<3;i--){

if(i%2!==0){

impares.push(i);

}

}

for(let i=n+1;pares.length<3;i++){

if(i%2===0){

pares.push(i);

}

}

alert(

"Impares anteriores: "

+

impares.join(", ")

+

"\nPares siguientes: "

+

pares.join(", ")

);

}