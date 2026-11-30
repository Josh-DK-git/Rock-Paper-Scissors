//console.log("Hello World");
let computerScore=0;
let humanScore=0;
let rounds=0;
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

async function playRound(humanChoice,computerChoice)
{
	switch (humanChoice)
	{
		case "rock" :
		{
			rounds++;
			if(computerChoice==="paper")
			{
				alert("Round "+rounds+"\nYou lose, computer chose paper");
				computerScore++;
			}
			if(computerChoice==="rock")
			{
				alert("Round "+rounds+"\nIts a draw, computer chose rock.")
			}
			if(computerChoice==="scissors")
			{
				alert("Round "+rounds+"\nYou win, computer chose scissors")
				humanScore++;
			}
		}
		break;
		case "scissors" :
		{
			rounds++;
			if(computerChoice==="paper")
			{
				alert("Round "+rounds+"\nYou win, computer chose paper");
				humanScore++;
			}
			if(computerChoice==="scissors")
			{
				alert("Round "+rounds+"\nIts a draw, computer chose scissors.")
			}
			if(computerChoice==="rock")
			{
				alert("Round "+rounds+"\nYou lose, computer chose rock")
				computerScore++;
			}
		}
		break;	
		case "paper" :
		{
			rounds++;
			if(computerChoice==="paper")
			{
				alert("Round "+rounds+"\nIts a draw, computer chose paper");
			}
			if(computerChoice==="rock")
			{
				alert("Round "+rounds+"\nYou win, computer chose rock.")
				humanScore++;
			}
			if(computerChoice==="scissors")
			{
				alert("Round "+rounds+"\nYou lose, computer chose scissors")
				computerScore++;
			}
		}
	}
	let scores=[computerScore,humanScore];
	return scores;
}
async function playGame()
{
	playRound(getHumanChoice(),getComputerChoice());
	let scores=new Array();
	for(let i=0;i<4;i++)
	{
		scores[i]=await playRound(getHumanChoice(),getComputerChoice());
	}
	console.log(scores);
}
playGame();

