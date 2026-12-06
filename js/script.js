//console.log("Hello World");
let computerScore=0;
let humanScore=0;
let rounds=0;
let lives=5;
let p=document.querySelectorAll(".lives");
let h1=document.querySelector("h1");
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
//alert("Warning!\nYou are about to play 5 rounds of\nrock, paper, scissors \nwith the computer\n\nRules\nRock beats paper\nPaper beats rock\nScissors beats paper");
let getHumanChoice=()=>
{
	rounds++;
	return (prompt("Round "+rounds+"\nrock, paper or scissors?"));
}
//console.log(getHumanChoice());

async function playRound(humanChoice,computerChoice)
{
	switch (humanChoice)
	{
		case "rock" :
		{
			//rounds++;
			if(computerChoice==="paper")
			{
				//ert("You lose, computer chose paper");
				computerScore++;
				lives--;
				switch(lives)
				{
					case 5:
						p.textContent="!!!!!";	
					break;
					case 4:
						p.textContent="!!!!";
					break;
					case 3:
						p.textContent="!!!";
					break;
					case 2:
						p.textContent="!!";
					break;
					case 1:
						p.textContent="!";
					break;
					case 0:
						h1.textContent="GAME OVER";
					break;
				}
			}
			if(computerChoice==="rock")
			{
				//alert("Its a draw, computer chose rock.")
			}
			if(computerChoice==="scissors")
			{
			//	alert("You win, computer chose scissors")
				humanScore++;
			}
		}
		break;
		case "scissors" :
		{
			//rounds++;
			if(computerChoice==="paper")
			{
			//	alert("You win, computer chose paper");
				humanScore++;
			}
			if(computerChoice==="scissors")
			{
			//	alert("Its a draw, computer chose scissors.")
			}
			if(computerChoice==="rock")
			{
				computerScore++;
				lives--;
				switch(lives)
				{
					case 5:
						p.textContent="!!!!!";	
					break;
					case 4:
						p.textContent="!!!!";
					break;
					case 3:
						p.textContent="!!!";
					break;
					case 2:
						p.textContent="!!";
					break;
					case 1:
						p.textContent="!";
					break;
					case 0:
						h1.textContent="GAME OVER";
					break;
				}
			}
		}
		break;	
		case "paper" :
		{
			//rounds++;
			if(computerChoice==="paper")
			{
				//draw
			}
			if(computerChoice==="rock")
			{
				humanScore++;
			}
			if(computerChoice==="scissors")
			{
				computerScore++;
				lives--;
				switch(lives)
				{
					case 5:
						p.textContent="!!!!!";	
					break;
					case 4:
						p.textContent="!!!!";
					break;
					case 3:
						p.textContent="!!!";
					break;
					case 2:
						p.textContent="!!";
					break;
					case 1:
						p.textContent="!";
					break;
					case 0:
						h1.textContent="GAME OVER";
					break;
				}
				
			}
		}
	}
	let scores=[computerScore,humanScore];
	return scores;
}
async function playGame()
{
	let scores=new Array();
	for(let i=0;i<5;i++)
	{
		scores[i]=await playRound(getHumanChoice(),getComputerChoice());
	}
	if(scores[4][0]<scores[4][1])
	{
		alert("Congradulations\nYou are the winner!");
	}
	else if(scores[4][0]!=scores[4][1]) 
	{
		alert("Sorry\nComputer has won.");
	}
	else if(scores[4][0]===scores[4][1])
	{
		alert("Nobody wins\nIts a draw.")
	}
	

}

let choice= document.querySelector(".choices");

choice.addEventListener("click",(event)=>{
	let computer=getComputerChoice();
	switch(event.target.id)
	{
		case "ROCK" :
		{
			
			playRound("rock",computer);
		}
		break;
		case "PAPER" :
		{
			playRound("paper",computer);		
		}
		break;
		case "SCISSORS" :
		{
			playRound("scissors",computer);
		}
		break;
	}
});

//playGame();

