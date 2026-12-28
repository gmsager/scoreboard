let homeBtn1 = document.getElementById("add-1-home")
let homeBtn2 = document.getElementById("add-2-home")
let homeBtn3 = document.getElementById("add-3-home")

let awayBtn1 = document.getElementById("add-1-away")
let awayBtn2 = document.getElementById("add-2-away")
let awayBtn3 = document.getElementById("add-3-away")

let resetBtn = document.getElementById("reset-btn")

let homeCount = 0 
let awayCount = 0 

let homeCountEl = document.getElementById("home-count-el")
let awayCountEl = document.getElementById("away-count-el")



function addOneHome(){
    homeCount += 1; 
    homeCountEl.textContent = homeCount; 
}

function addTwoHome(){
    homeCount += 2; 
    homeCountEl.textContent = homeCount; 
}

function addThreeHome(){
    homeCount += 3; 
    homeCountEl.textContent = homeCount; 
}

function addOneAway(){
    awayCount += 1; 
    awayCountEl.textContent = awayCount; 
}

function addTwoAway(){
    awayCount += 2; 
    awayCountEl.textContent = awayCount; 
}

function addThreeAway(){
    awayCount += 3; 
    awayCountEl.textContent = awayCount; 
}

function newGame(){
    homeCount = 0; 
    homeCountEl.textContent = homeCount; 
    awayCount = 0; 
    awayCountEl.textContent = awayCount; 
}