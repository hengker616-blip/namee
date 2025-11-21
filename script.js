const symbols = ["🍒","🍋","⭐","🔔","💎","👑","WILD","BONUS"];
let credit = 9999999; // saldo unlimited
let currentBet = 10;
let autoSpin = false;

updateSaldo();

function setBet(amount){
    currentBet = amount;
    document.getElementById("selectedBet").textContent = amount;
}

function updateSaldo(){
    document.getElementById("credit").textContent = credit;
}

// Fungsi untuk dapatkan simbol reel dengan kontrol menang/kalah
function getSymbol(control="random"){ 
    // control: "win", "lose", "jackpot", "bonus", "random"
    switch(control){
        case "win":
            return symbols[Math.floor(Math.random()*5)]; // simbol biasa menang
        case "jackpot":
            return "WILD";
        case "bonus":
            return "BONUS";
        case "lose":
        default:
            return symbols[Math.floor(Math.random()*symbols.length)];
    }
}

function animateReel(element){
    let count=0;
    let anim=setInterval(()=>{
        element.textContent=symbols[Math.floor(Math.random()*symbols.length)];
        element.style.transform=`translateY(${Math.sin(count/3)*20}px)`;
        count++;
        if(count>20) clearInterval(anim);
    },70);
}

function toggleAutoSpin(){
    autoSpin = !autoSpin;
    if(autoSpin) spin();
}

function toggleFullscreen(){
    if(!document.fullscreenElement) document.documentElement.requestFullscreen();
    else document.exitFullscreen();
}

// Mode kontrol: atur menang/kalah
let mode = "random"; 
// bisa diubah di console: mode="win", mode="lose", mode="jackpot", mode="bonus"

function spin(){
    // saldo tidak berkurang, unlimited
    updateSaldo();

    document.getElementById("spinSound").play();

    const reels = [
        document.getElementById("reel1"),
        document.getElementById("reel2"),
        document.getElementById("reel3"),
        document.getElementById("reel4"),
        document.getElementById("reel5")
    ];

    reels.forEach(r=>animateReel(r));

    setTimeout(()=>{
        let final = [];
        reels.forEach(r=>{
            let symbol = getSymbol(mode);
            r.textContent = symbol;
            final.push(symbol);
            r.style.transform="translateY(0)";
        });
        checkResult(final);
        if(autoSpin) setTimeout(spin, 1000);
    },1600);
}

function checkResult(arr){
    let result="";
    let gain=0;
    const counts = arr.reduce((a,v)=>{a[v]=(a[v]||0)+1;return a;},{});

    if(counts["WILD"]>=3){
        result="💥 SUPER WILD JACKPOT!!! +500 Kredit";
        gain=500;
        document.getElementById("winSound").play();
        showBonusModal();
    }else if(counts["BONUS"]>=3){
        result="🎁 BONUS ROUND! +200 Kredit";
        gain=200;
        showBonusModal();
    }else if(Object.values(counts).includes(5)){
        result="👑 JACKPOT 5 OF A KIND! +300 Kredit";
        gain=300;
        document.getElementById("winSound").play();
    }else if(Object.values(counts).includes(4)){
        result="🎉 4 OF A KIND! +150 Kredit";
        gain=150;
    }else if(Object.values(counts).includes(3)){
        result="✨ 3 OF A KIND! +80 Kredit";
        gain=80;
    }else{
        result="😢 Kalah!";
    }

    credit += gain; // saldo tetap unlimited
    updateSaldo();
    document.getElementById("result").textContent=result;
}

function showBonusModal(){
    const modal = document.getElementById("bonusModal");
    modal.style.display = "flex";
}

function claimBonus(){
    const modal = document.getElementById("bonusModal");
    const bonus = Math.floor(Math.random()*500)+50;
    credit += bonus;
    updateSaldo();
    document.getElementById("result").textContent = `🎉 Bonus Wheel! +${bonus} Kredit`;
    modal.style.display = "none";
}

// Background Music
setTimeout(()=>{
    const bgm=document.getElementById("bgm");
    bgm.volume=0.3;
    bgm.play();
},1000);
