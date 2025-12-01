const p = 3.14567;
let radius;
let area;

document.getElementById("mysub").onclick=function(){
    radius=document.getElementById("myblo").value;
    radius=Number(radius);
    area=p*radius*radius;
    document.getElementById("mybro").textContent=area;
}