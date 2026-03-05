console.log('Hello Player')
// VARIABLES
let humanScore = 0
let computerScore = 0
let ties = 0

let urChoice1 = ''
let compChoice1 = ''

// FUNCTIONS
function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getComputerChoice(){
  let computerChoice = getRandomInt(1,3)
  if (computerChoice == 1)     {let toPlay = 'ROCK'    ;return toPlay}
  else if (computerChoice == 2){let toPlay = 'PAPER'   ;return toPlay}
  else if (computerChoice == 3){let toPlay = 'SCISSORS';return toPlay}
  }

function playRound(humanChoice, computerChoice){
  
  
  if (humanChoice == 'ROCK' && computerChoice == 'SCISSORS'){ 
    humanScore += 1
    console.log(humanScore)
    urChoice.textContent = 'you played ROCK - '
    compChoice.textContent = 'he played SCISSORS'
    if (humanScore === 5 || computerScore === 5){
      rockBtn.disabled = true
      paperBtn.disabled = true
      scissorsBtn.disabled = true
    }
    if (humanScore == 5){
      score.textContent = `You Won ${humanScore} to ${computerScore} against the computer`
    }
    else if (computerScore == 5){
      score.textContent = `You  ${humanScore} to ${computerScore} against the computer`
    }
    else{
      score.textContent = `You ${humanScore} - ${computerScore} Computer // Ties ${ties}`
    }
    return ( 'you')}
  if (humanChoice == 'SCISSORS' && computerChoice == 'PAPER'){
    humanScore += 1
    console.log(humanScore)
    urChoice.textContent = 'you played SCISSORS - '
    compChoice.textContent = 'he played PAPER'
    if (humanScore === 5 || computerScore === 5){
      rockBtn.disabled = true
      paperBtn.disabled = true
      scissorsBtn.disabled = true
    }
    if (humanScore == 5){
      score.textContent = `You Won ${humanScore} to ${computerScore} against the computer`
    }
    else if (computerScore == 5){
      score.textContent = `You  ${humanScore} to ${computerScore} against the computer`
    }
    else{
    score.textContent = `You ${humanScore} - ${computerScore} Computer // Ties ${ties}`
    }
    return ( 'you')}
  if (humanChoice == 'PAPER' && computerChoice == 'ROCK'){
    humanScore += 1
    console.log(humanScore)
    urChoice.textContent = 'you played PAPER - '
    compChoice.textContent = 'he played ROCK'
    if (humanScore === 5 || computerScore === 5){
      rockBtn.disabled = true
      paperBtn.disabled = true
      scissorsBtn.disabled = true
    }
    if (humanScore == 5){
      score.textContent = `You Won ${humanScore} to ${computerScore} against the computer`
    }
    else if (computerScore == 5){
      score.textContent = `You  ${humanScore} to ${computerScore} against the computer`
    }
    else{
    score.textContent = `You ${humanScore} - ${computerScore} Computer // Ties ${ties}`
    }
    return ( 'you')}
  if (humanChoice == 'ROCK' && computerChoice == 'PAPER'){
    computerScore += 1
    console.log(computerScore)
    urChoice.textContent = 'you played ROCK - '
    compChoice.textContent = 'he played PAPER'
    if (humanScore === 5 || computerScore === 5){
      rockBtn.disabled = true
      paperBtn.disabled = true
      scissorsBtn.disabled = true
    }
    if (humanScore == 5){
      score.textContent = `You Won ${humanScore} to ${computerScore} against the computer`
    }
    else if (computerScore == 5){
      score.textContent = `You  ${humanScore} to ${computerScore} against the computer`
    }
    else{
    score.textContent = `You ${humanScore} - ${computerScore} Computer // Ties ${ties}`
    }
    return ( 'The bot')}   
  if (humanChoice == 'PAPER' && computerChoice == 'SCISSORS'){
    computerScore += 1
    console.log(computerScore)
    urChoice.textContent = 'you played PAPER - '
    compChoice.textContent = 'he played SCISSORS'
    if (humanScore === 5 || computerScore === 5){
      rockBtn.disabled = true
      paperBtn.disabled = true
      scissorsBtn.disabled = true
    }
    if (humanScore == 5){
      score.textContent = `You Won ${humanScore} to ${computerScore} against the computer`
    }
    else if (computerScore == 5){
      score.textContent = `You  ${humanScore} to ${computerScore} against the computer`
    }
    else{
    score.textContent = `You ${humanScore} - ${computerScore} Computer // Ties ${ties}`
    }
    return ( 'The bot')}      
  if (humanChoice == 'SCISSORS' && computerChoice == 'ROCK'){
    computerScore += 1
    console.log(computerScore)
    urChoice.textContent = 'you played SCISSORS - '
    compChoice.textContent = 'he played ROCK'
    if (humanScore === 5 || computerScore === 5){
      rockBtn.disabled = true
      paperBtn.disabled = true
      scissorsBtn.disabled = true
    }
    if (humanScore == 5){
      score.textContent = `You Won ${humanScore} to ${computerScore} against the computer`
    }
    else if (computerScore == 5){
      score.textContent = `You  ${humanScore} to ${computerScore} against the computer`
    }
    else{
    score.textContent = `You ${humanScore} - ${computerScore} Computer // Ties ${ties}`
    }
    return ( 'The bot')}   
  else{
    ties += 1
    urChoice.textContent = 'You Tied!'
    compChoice.textContent = ''
    score.textContent = `You ${humanScore} - ${computerScore} Computer // Ties ${ties}`
    return 'no one'
  }
  
}

// INTERACTIONS
const uiSpace = document.getElementById('ui')
console.log(uiSpace)
let buttonsDiv = document.createElement('div')
const rockBtn = document.createElement('button')
rockBtn.textContent = 'ROCK 🪨'
rockBtn.addEventListener('click',() => {
  playRound('ROCK', getComputerChoice())
})
buttonsDiv.appendChild(rockBtn)
const paperBtn = document.createElement('button')
paperBtn.textContent = 'PAPER📄'
paperBtn.addEventListener('click',() => {
  playRound('PAPER', getComputerChoice())
})
buttonsDiv.appendChild(paperBtn)
const scissorsBtn = document.createElement('button')
scissorsBtn.textContent = 'SCISSORS✂️'
scissorsBtn.addEventListener('click',() => {
  playRound('SCISSORS', getComputerChoice())
})

buttonsDiv.appendChild(scissorsBtn)
uiSpace.appendChild(buttonsDiv)
const resultDiv = document.createElement('div')
const choices = document.createElement('div')
const urChoice = document.createElement('div')
choices.appendChild(urChoice)
const compChoice = document.createElement('div')
choices.appendChild(compChoice)
resultDiv.appendChild(choices)
const score = document.createElement('p')
score.textContent = `You ${humanScore} - ${computerScore} Computer // Ties ${ties}`
resultDiv.appendChild(score)
uiSpace.appendChild(resultDiv)


