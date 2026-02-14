const moon = document.getElementById("moon");
const moonContainer = document.getElementById("moonContainer");
const galaxyScene = document.getElementById("galaxyScene");
const music = document.getElementById("music");
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
const textsContainer = document.getElementById("texts");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const letter = document.getElementById("letter");
const typedText = document.getElementById("typedText");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

/* FRASES */
const phrases = [
"mi amorshito","mi vida","mi todo","mi keni",
"mi cosita preciosha","mi diosa griega",
"mi linda y inteligente novia","mi futura esposa",
"mi cielo","mi corazoncito"
];

phrases.forEach(text => {
    let span = document.createElement("span");
    span.innerText = text;
    span.style.left = Math.random()*100+"%";
    span.style.fontSize = (Math.random()*20+20)+"px";
    textsContainer.appendChild(span);
});

/* ESTRELLAS */
let stars=[];
for(let i=0;i<300;i++){
stars.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*2});
}

function drawStars(){
ctx.clearRect(0,0,canvas.width,canvas.height);
ctx.fillStyle="white";
stars.forEach(s=>{
ctx.beginPath();
ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
ctx.fill();
s.y+=0.5;
if(s.y>canvas.height)s.y=0;
});
requestAnimationFrame(drawStars);
}

/* CLICK LUNA */
moon.addEventListener("click",()=>{
moonContainer.style.display="none";
galaxyScene.classList.remove("hidden");
music.play();
drawStars();
});

/* BOTON NO QUE HUYE */
noBtn.addEventListener("mouseover",()=>{
noBtn.style.position="absolute";
noBtn.style.top=Math.random()*window.innerHeight+"px";
noBtn.style.left=Math.random()*window.innerWidth+"px";
});

/* CARTA Y EFECTO ESCRITURA */
const message = `Buen día mi amorshito keni...

Espero hoy no dejes de reír con tú extravagante y hermosha risa qué tanto amo junto a la sonrisa de tú linda carita.

Sé qué no llevamos muchos meses de conocernos; y qué hemos pasado por altos y bajos, hemos aprendido de errores más qué todo yo jajajaj.

Desde qué te conocí sólo vi a una chica extraña... pero terminé encontrando a alguien única e inigualable.

No me arrepiento de mi decisión al querer estar contigo, me siento bendecido.

Eres humor, carisma, ternura, belleza y más de lo que puedo describir.

Quiero seguir creciendo a tú lado en todos los aspectos;

function typeWriter(text,i=0){
if(i<text.length){
typedText.innerHTML+=text.charAt(i);
setTimeout(()=>typeWriter(text,i+1),30);
}
}

yesBtn.addEventListener("click",()=>{
document.querySelector(".question").style.display="none";
letter.style.display="flex";
typeWriter(message);
});