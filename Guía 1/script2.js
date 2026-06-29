function ej2(){

let N1=
Number(document.getElementById("n1").value);

let N2=
Number(document.getElementById("n2").value);

let N3=
Number(document.getElementById("n3").value);

let r;

if(N1===N2){

r=N1+N2+N3;

}

else if(N1<N2){

r=N1*N2;

}

else{

r=(N1/N2)*N3;

}

alert("Resultado: "+r);

}