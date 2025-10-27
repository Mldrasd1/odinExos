var humanScore = 0;
var computerScore = 0;
var computerChoise = "";
var draws = 0;
function getComputerChoise() {
  let h = Math.random();
  if (h < 0.3) return (computerChoise = "paper");
  else if (h > 0.3 && h < 0.6) return (computerChoise = "scissors");
  else return (computerChoise = "rock");
}

function playRound(humanchoise) {
  getComputerChoise();
  let returnn = "";
  const p1 = document.querySelector("#p1");
  const p2 = document.querySelector("#p2");
  const p3 = document.querySelector("#p3");

  if (humanchoise == computerChoise) {
    draws++;
    p3.textContent = `draw ${humanchoise} equals ${computerChoise} result :${draws}`;
    return "draw";
  } else if (humanchoise == "paper" && computerChoise == "scissors") {
    computerScore++;
    p1.textContent = `computer win ${computerChoise} beats ${humanchoise}`;
    p2.textContent = `computer score : ${computerScore} ; human score : ${humanScore}`;
    return;
  } else if (humanchoise == "paper" && computerChoise == "rock") {
    humanScore++;
    p1.textContent = `human win ${humanchoise} beats ${computerChoise}`;
    p2.textContent = `computer score : ${computerScore} ; human score : ${humanScore}`;
    return;
  } else if (humanchoise == "scissors" && computerChoise == "paper") {
    humanScore++;
    p1.textContent = `human win ${humanchoise} beats ${computerChoise}`;
    p2.textContent = `computer score : ${computerScore} ; human score : ${humanScore}`;
    return;
  } else if (humanchoise == "scissors" && computerChoise == "rock") {
    computerScore++;
    p1.textContent = `computer win ${computerChoise} beats ${humanchoise}`;
    p2.textContent = `computer score : ${computerScore} ; human score : ${humanScore}`;
    return;
  } else if (humanchoise == "rock" && computerChoise == "paper") {
    computerScore++;
    p1.textContent = `computer win ${computerChoise} beats ${humanchoise}`;
    p2.textContent = `computer score : ${computerScore} ; human score : ${humanScore}`;
    return;
  } else if (humanchoise == "rock" && computerChoise == "scissors") {
    humanScore++;
    p1.textContent = `human win ${humanchoise} beats ${computerChoise}`;
    p2.textContent = `computer score : ${computerScore} ; human score : ${humanScore}`;
    return;
  }
}
