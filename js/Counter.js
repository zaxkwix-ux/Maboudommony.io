let interval;
let running = false;

function toggleRandom(){

const boxes = document.querySelectorAll(".box");
const btn = document.getElementById("btn");

if(!running){

running = true;
btn.innerText = "Stop";

interval = setInterval(()=>{

boxes.forEach(box=>{
box.innerText = Math.floor(Math.random()*100);
});

},100);

}else{

running = false;
btn.innerText = "Start";
clearInterval(interval);

}

}