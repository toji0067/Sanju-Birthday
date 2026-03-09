function openCard(){
const popup = document.getElementById("popup");
popup.classList.add("show");
}

function closeCard(){
const popup = document.getElementById("popup");
popup.classList.remove("show");
}

window.onload = function(){
confetti({
particleCount:200,
spread:120,
origin:{y:0.6}
});
}