
/* ==========================================
   Happy Friendship Day
   script_new.js
========================================== */

const loadingScreen = document.getElementById("loading-screen");
const passwordSection = document.getElementById("password-section");
const surpriseSection = document.getElementById("surprise-section");

const passwordInput = document.getElementById("passwordInput");
const unlockBtn = document.getElementById("unlockBtn");
const wrongPassword = document.getElementById("wrongPassword");

const giftBox = document.getElementById("giftBox");
const gift = document.querySelector(".gift");

const typingText = document.getElementById("typingText");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const replayBtn = document.getElementById("replayBtn");

const PASSWORD = "Aman";

const message = `Dear Riya ❤️

Happy Friendship Day!

True friendship is one of the most beautiful gifts in life.

Thank you for being such a wonderful friend.

May our friendship always stay strong,
filled with happiness,
smiles,
respect,
and unforgettable memories.

Once again,

Happy Friendship Day ❤️

— Waris`;



/* ==========================================
Loading Screen
========================================== */

window.addEventListener("load",()=>{

setTimeout(()=>{

loadingScreen.style.opacity="0";

setTimeout(()=>{

loadingScreen.style.display="none";

},800);

},3000);

});



/* ==========================================
Password Check
========================================== */

unlockBtn.addEventListener("click",checkPassword);

passwordInput.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

checkPassword();

}

});

function checkPassword(){

if(passwordInput.value.trim()===PASSWORD){

wrongPassword.innerHTML="";

passwordSection.style.display="none";

surpriseSection.style.display="block";

createHearts();

}
else{

wrongPassword.innerHTML="❌ Wrong Password";

passwordInput.value="";

}

}



/* ==========================================
Typing Effect
========================================== */

let index=0;

function typeMessage(){

typingText.innerHTML="";

index=0;

let timer=setInterval(()=>{

typingText.innerHTML+=message.charAt(index);

index++;

if(index>=message.length){

clearInterval(timer);

}

},40);

}
/* ==========================================
Gift Open
========================================== */

giftBox.addEventListener("click",()=>{

if(!gift.classList.contains("open")){

gift.classList.add("open");

typeMessage();

startConfetti();

playMusic();

}

});

/* ==========================================
Music
========================================== */

function playMusic(){

music.play().catch(()=>{});

musicBtn.innerHTML='<i class="fa-solid fa-pause"></i> Pause Music';

}

musicBtn.addEventListener("click",()=>{

if(music.paused){

music.play();

musicBtn.innerHTML='<i class="fa-solid fa-pause"></i> Pause Music';

}else{

music.pause();

musicBtn.innerHTML='<i class="fa-solid fa-music"></i> Play Music';

}

});

/* ==========================================
Replay
========================================== */

replayBtn.addEventListener("click",()=>{

gift.classList.remove("open");

typingText.innerHTML="";

setTimeout(()=>{

gift.classList.add("open");

typeMessage();

startConfetti();

},500);

});

/* ==========================================
Floating Hearts
========================================== */

function createHearts(){

setInterval(()=>{

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"%";

heart.style.fontSize=(20+Math.random()*25)+"px";

heart.style.animationDuration=(4+Math.random()*4)+"s";

document.getElementById("floating-hearts").appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

},400);

}
/* ==========================================
Confetti
========================================== */

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

let particles = [];

function startConfetti() {

    particles = [];

    for (let i = 0; i < 180; i++) {

        particles.push({

            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,

            r: Math.random() * 6 + 3,

            dx: Math.random() * 4 - 2,

            dy: Math.random() * 5 + 3,

            color: `hsl(${Math.random()*360},100%,60%)`

        });

    }

    animateConfetti();

}

function animateConfetti(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{

        ctx.beginPath();

        ctx.fillStyle=p.color;

        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);

        ctx.fill();

        p.x+=p.dx;

        p.y+=p.dy;

    });

    particles=particles.filter(p=>p.y<canvas.height+20);

    if(particles.length){

        requestAnimationFrame(animateConfetti);

    }

}

/* ==========================================
Auto Focus
========================================== */

window.addEventListener("load",()=>{

    passwordInput.focus();

});