function makebubble(){
   let clutter =""
    for (let i = 0; i <=260; i++) { 
        let rn = Number (Math.floor(Math.random() * 10));
        clutter += `<div class="bubble">${rn}</div>`;
    }
    document.querySelector(".bottom").innerHTML = clutter;

}
makebubble();
let timer = 60;
function runTimer(){
    let timing = setInterval(function() {
        if(timer > 0){
           timer--;
           document.querySelector("#timervalue").textContent = timer;
        } else {
            clearInterval(timing);
            document.querySelector(".bottom").innerHTML = `<h1>Game Over</h1> <h4>Your score is ${score}</h4>` ;
        }
    }, 1000);
}

runTimer();
let rx = 0;
function getNewHit(){
    rx = Math.floor(Math.random() * 10);
     document.querySelector("#hitvalue").textContent = rx;
    
}
getNewHit();
let score = 0;
function getScore(){
    score += 10;
    document.querySelector("#scor").textContent = score;
    
}
getScore();
document.querySelector(".bottom").addEventListener("click", function(a) {
   let n = Number( a.target.textContent);
    if(n === rx){
       
        getScore();
        getNewHit();
        makebubble();
    }
   
    
});

