let currentState= {score1:0,score2:0,
    team1:[],
    team2:[]
}

let firstDisplay = document.getElementById("firstDisplay");
let secondDisplay = document.getElementById("secondDisplay");

let goal1 = document.getElementById("goal1");
goal1.innerText = currentState.score1; 
let goal2 = document.getElementById("goal2");
goal2.innerText = currentState.score2; 



let team1Name = document.getElementById('team1Name'); 
let team2Name = document.getElementById('team2Name'); 



function browse(){
    //search a player
}

function end(){
    location.reload()
}

function add1(){
    let name = prompt('First Team name'); 
    team1Name.innerText = name; 

   if (team1Name.textContent.trim() !== '') {
    document.querySelector('#team1button').style.display = 'none';
}

}

function add2(){
    let name = prompt('Second Team name'); 
    team2Name.innerText = name; 
       if (team2Name.textContent.trim() !== '') {
    document.querySelector('#team2button').style.display = 'none';
}

}
function displayPlayers() {
    firstDisplay.innerHTML = currentState.team1
        .map(item => `<li>${item}</li>`)
        .join('');

    secondDisplay.innerHTML = currentState.team2
        .map(item => `<li>${item}</li>`)
        .join('');
}


function addPlayer1() {
    let details = prompt('Player name');

    if (details && details.trim() !== "") {
        currentState.team1.push(details.trim());
        displayPlayers();
    }
}

function addPlayer2() {
    let details = prompt('Player name');

    if (details && details.trim() !== "") {
        currentState.team2.push(details.trim());
        displayPlayers();
    }
}

function score1(){
    
    currentState.score1 +=1;
    goal1.innerText = currentState.score1; 

}

function score2(){
    
    currentState.score2 +=1;
    goal2.innerText = currentState.score2; 

}