/* let pi=3.1469;
let radius;
let circum;
 
radius=window.prompt("Enter the radius value");
circum=2*pi*radius;
console.log(circum);*/

/*const p = 3.14567;
let radius;
let area;

document.getElementById("mysub").onclick=function(){
    radius=document.getElementById("myblo").value;
    radius=Number(radius);
    area=p*radius*radius;
    document.getElementById("mybro").textContent=area;
}*/

 const minusbt=document.getElementById("minusbt");
const restartbt=document.getElementById("restartbt");
const plusbt=document.getElementById("plusbt");
const label=document.getElementById("label");
let count=0;
minusbt.onclick=function(){
    count--;
    label.textContent=count;
}
plusbt.onclick=function(){
    count++;
    label.textContent=count;
}
restartbt.onclick=function(){
    count=0;
    label.textContent=count;
}


/*
const email="kalyan@1028";
 let initial=email.slice(0,email.indexOf("@"));
 let final=email.slice(email.indexOf("@")+1);
 console.log(initial);
 console.log(final);
 */

/*

let logged = false;
let user;
let pass;

while(!logged){
    user = window.prompt(`Enter your name`);
    pass = window.prompt(`Enter your pass`);

    if(user=== "myuser" && pass==="mypass"){
        logged = true;
        console.log("You are logged in");
    }
    else{
        console.log("Invalid");
    }
}
*/
/*
const box = document.getElementById("box");
const fahren = document.getElementById("fahren");
const celsius = document.getElementById("celsius");
const  result = document.getElementById("result");
let temp;
function convert(){
    if(fahren.checked){
        temp=Number(box.value);
        temp=(temp*9/5) +32;
        result.textContent=temp.toFixed(1)+"°F"
    }
    else if(celsius.checked){
        temp=Number(box.value);
        temp=(temp-32)*5/9;
        result.textContent=temp.toFixed(1)+"°c  "
    }
    else{
        result.textContent="select au nit";
    }

} */