/* ===========================
   SCRIPT.JS
=========================== */

// ===================
// PINDAH HALAMAN
// ===================

function nextPage(page){

    // sembunyikan semua halaman
    document.querySelectorAll(".page").forEach(item=>{
        item.classList.remove("active");
    });

    // tampilkan halaman tujuan
    document.getElementById("page"+page).classList.add("active");

}


// ===================
// TOMBOL KABUR 😂
// ===================

const kabur = document.getElementById("kabur");

if(kabur){

    kabur.addEventListener("mouseover",()=>{

        const x = Math.random()*250-125;
        const y = Math.random()*180-90;

        kabur.style.transform =
        `translate(${x}px,${y}px)`;

    });

}


// ===================
// KONFETI
// ===================

const confettiBtn = document.getElementById("confetti");

if(confettiBtn){

confettiBtn.addEventListener("click",()=>{

    alert("🤗 Peluk Virtual ❤️\n\nHappy Birthday Ali!\nSemoga selalu sehat, bahagia, dan semua impianmu tercapai.\n\nI Love You ❤️");

});

}


// ===================
// HATI BERJATUHAN
// ===================

setInterval(()=>{

    const heart=document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="fixed";

    heart.style.left=Math.random()*100+"vw";

    heart.style.top="-30px";

    heart.style.fontSize=Math.random()*20+15+"px";

    heart.style.animation="fallHeart 6s linear";

    heart.style.pointerEvents="none";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6000);

},500);


// ===================
// STYLE ANIMASI HATI
// ===================

const style=document.createElement("style");

style.innerHTML=`

@keyframes fallHeart{

0%{

transform:translateY(-20px) rotate(0deg);

opacity:1;

}

100%{

transform:translateY(110vh) rotate(360deg);

opacity:0;

}

}

`;

document.head.appendChild(style);