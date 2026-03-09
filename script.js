function openCard(){
const popup = document.getElementById("popup");
popup.classList.add("show");
}

function closeCard(){
const popup = document.getElementById("popup");
popup.classList.remove("show");
}
function playMusic(){
let music = document.getElementById("bgMusic");
music.play().catch(function(err){
console.log("Music blocked until user interaction");
});
}

function stopMusic(){
let music = document.getElementById("bgMusic");
music.pause();
music.currentTime = 0;
}

window.onload = function(){
confetti({
particleCount:200,
spread:120,
origin:{y:0.6}
});
}
function checkCode(){

let code = document.getElementById("secretCode").value;

if(code === "pagal"){

document.getElementById("portalPage").style.display="none";
document.getElementById("loadingScreen").style.display="block";

setTimeout(function(){

document.getElementById("loadingScreen").style.display="none";
document.getElementById("birthdayPage").style.display="block";

},3000);

}

else if(code === "cake"){
window.location.href = "cake.html";
}
else if(code === "universe"){
window.location.href="universe.html";
}
else if(code === "heart"){
window.location.href = "heart-page/index.html";
}
else if(code === "boom"){
window.location.href = "boom-page/index.html";
}
else if(code === "tree"){
window.location.href = "love-tree/index.html";
}
else if(code === "surprise"){
window.location.href = "birthday-surprise/index.html";
}

}
function newFact(){

let facts = [

"The human brain generates enough electricity to power a small bulb.",

"The heart can beat even when removed from the body if oxygen is supplied.",

"Your stomach lining renews every 3–4 days.",

"Blood vessels in the body stretch nearly 100,000 km.",

"The femur is the strongest bone in the body.",

"Humans share about 60% DNA with bananas."

];

let randomFact = facts[Math.floor(Math.random()*facts.length)];

document.getElementById("factText").innerHTML = randomFact;

}
window.addEventListener("DOMContentLoaded", function(){

document.getElementById("secretCode").addEventListener("keypress", function(e){

if(e.key === "Enter"){
checkCode();
}

});

});
function blowCandle(){

document.getElementById("bdaycake").innerHTML="🧁";

confetti({
particleCount:150,
spread:100
});

}
