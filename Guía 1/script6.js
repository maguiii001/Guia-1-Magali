function ej6(){

let n=
Number(document.getElementById("factorial").value);

let factorial=1;

for(let i=1;i<=n;i++){

factorial*=i;

}

alert(

"Factorial: "

+

factorial

);

}