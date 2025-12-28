const alan = document.getElementById("alan");
const skorSpan = document.getElementById("skor");
const sureSpan = document.getElementById("sure");
const baslatBtn = document.getElementById("baslat");

let skor = 0;
let sure = 20;
let oyunInterval;
let sureInterval;

const emojiler = ["🤡","💀","🍌","👁️","🔥","🧠","🦆","💩","😈"];

baslatBtn.addEventListener("click", baslat);

function baslat() {
    alan.innerHTML = "";
    skor = 0;
    sure = 20;
    skorSpan.textContent = skor;
    sureSpan.textContent = sure;

    clearInterval(oyunInterval);
    clearInterval(sureInterval);

    oyunInterval = setInterval(emojiOlustur, 700);
    sureInterval = setInterval(() => {
        sure--;
        sureSpan.textContent = sure;

        if (sure <= 0) {
            oyunuBitir();
        }
    }, 1000);
}

function emojiOlustur() {
    const e = document.createElement("div");
    e.className = "hedef";
    e.textContent = emojiler[Math.floor(Math.random() * emojiler.length)];

    e.style.left = Math.random() * (window.innerWidth - 60) + "px";
    e.style.top  = Math.random() * (window.innerHeight - 60) + "px";

    e.onclick = () => {
        skor += 10;
        skorSpan.textContent = skor;
        e.remove();
    };

    alan.appendChild(e);

    setTimeout(() => {
        e.remove();
    }, 1500);
}

function oyunuBitir() {
    clearInterval(oyunInterval);
    clearInterval(sureInterval);

    alert("Oyun bitti! Skor: " + skor);

    let skorlar = JSON.parse(localStorage.getItem("skorlar") || "[]");
    skorlar.push(skor);
    skorlar.sort((a,b) => b - a);
    skorlar = skorlar.slice(0,5);
    localStorage.setItem("skorlar", JSON.stringify(skorlar));

    skorGoster();
}

function skorGoster() {
    const liste = document.getElementById("liste");
    liste.innerHTML = "";

    const skorlar = JSON.parse(localStorage.getItem("skorlar") || "[]");
    skorlar.forEach(s => {
        const li = document.createElement("li");
        li.textContent = s;
        liste.appendChild(li);
    });
}

skorGoster();
