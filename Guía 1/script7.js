function ej7(){

let r="";

for(let i=1;i<=30;i++){

if(i%3===0&&i%5===0){

r+="FizzBuzz\n";

}

else if(i%3===0){

r+="Fizz\n";

}

else if(i%5===0){

r+="Buzz\n";

}

else{

r+=i+"\n";

}

}

alert(r);

}