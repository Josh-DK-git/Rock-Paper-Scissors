//console.log("Hello World");
let computerScore=0;
let humanScore=0;
let getComputerChoice=()=>
{
	let choice=Math.random()*3;
	choice=Math.floor(choice)+1;
	switch (choice)
	{
		case 1:
		return "rock"
		break;
		case 2:
		return "paper"
		break;
		case 3:
		return "scissors"
		break;
	}
}

//console.log(getComputerChoice());

let getHumanChoice=()=>
{
	return (prompt("rock, paper or scissors?"));
}
//console.log(getHumanChoice());

function playRound(humanChoice,computerChoice)
{
	switch (humanChoice)
	{
		case "rock" :
		{
			if(computerChoice==="paper")
			{
				console.log("You lose, computer chose paper");
				computerScore++;
			}
			if(computerChoice==="rock")
			{
				console.log("Its a draw, computer chose rock.")
			}
			if(computerChoice==="scissors")
			{
				console.log("You win, computer chose scissors")
				humanScore++;
			}
		}
		break;
		case "scissors" :
		{
			if(computerChoice==="paper")
			{
				console.log("You win, computer chose paper");
				humanScore++;
			}
			if(computerChoice==="scissors")
			{
				console.log("Its a draw, computer chose scissors.")
			}
			if(computerChoice==="rock")
			{
				console.log("You lose, computer chose rock")
				computerScore++;
			}
		}
		break;	
		case "paper" :
		{
			if(computerChoice==="paper")
			{
				console.log("Its a draw, computer chose paper");
			}
			if(computerChoice==="rock")
			{
				console.log("You win, computer chose rock.")
				humanScore++;
			}
			if(computerChoice==="scissors")
			{
				console.log("You lose, computer chose scissors")
				computerScore++;
			}
		}
	}
}
function playGame()
{
	playRound(getHumanChoice(),getComputerChoice());
			
}

