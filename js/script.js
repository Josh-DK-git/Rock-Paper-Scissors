//console.log("Hello World");
let computerScore=0;
let humanScore=0;
let rounds=0;
let lives=5;
let p;
if(window.screen.width<=900)
{
	p=document.querySelectorAll(".livesA");
}
else
{
	p=document.querySelectorAll(".lives");
}
let h1=document.querySelector("h1");
let scoresDiv=document.querySelector(".scores");
let computer=document.querySelector(".com");
let comImg=document.getElementById("computerImg");
let imgSwi=false;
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
	console.log(window.screen.width);
	if(lives==-1 && window.screen.width<=900)
	{
		console.log("Game over");
		let divs=document.querySelectorAll("div");
		for(let elements of divs)
		{
			elements.remove();
		}
		let body=document.querySelector("body")
		let reset=document.createElement("button");
		reset.textContent="Start Again?";
		reset.setAttribute("class","buttonCls")
		reset.addEventListener("click",()=>{
			window.location.reload();
		})
		body.setAttribute("class","gameOver");
		let game=document.createElement("h1");
		game.textContent="GAME OVER!";
		game.setAttribute("style","font-size:50px;");
		body.appendChild(game);
		body.appendChild(reset);
		
	}
	console.log("lives : "+lives);
	switch (humanChoice)
	{
		case "rock" :
		{
			//rounds++;
			if(computerChoice==="paper")
			{
				//ert("You lose, computer chose paper");
				
				computerScore++;
				//if(lives>0)
				lives--;
				computer.textContent="You lose, Computer chose PAPER";
				comImg.src="./img/paper.png";
				if(imgSwi==false)
				{
					comImg.setAttribute("class","comImg");
					imgSwi=true;
				}
				switch(lives)
				{
					case 4:
					{
						p[4].setAttribute("class","lost");
					}
					break;
					case 3:
					{
						p[3].setAttribute("class","lost");
						p[4].setAttribute("class","lost");
					}
					break;
					case 2:
					{
						p[2].setAttribute("class","lost");
						p[3].setAttribute("class","lost");
					}	
					break;
					case 1:
					{
						p[1].setAttribute("class","lost");
						p[2].setAttribute("class","lost");
					}
					break;
					case 0:
					{
						p[0].setAttribute("class","lost");
						p[1].setAttribute("class","lost");
					}
					break;
					case -1:
						h1.textContent="GAME OVER";
					break;
				}
			}
			if(computerChoice==="rock")
			{
				//alert("Its a draw, computer chose rock.")
				computer.textContent="Its a draw, Computer chose ROCK";
				if(imgSwi==false)
				{
					comImg.setAttribute("class","comImg");
					imgSwi=true;
				}
				comImg.src="./img/rock.png";
			}
			if(computerChoice==="scissors")
			{
			//	alert("You win, computer chose scissors")	
				humanScore++;
				if(lives<5)
				lives++;
				computer.textContent="You win, Computer chose SCISSORS ";
				if(imgSwi==false)
				{
					comImg.setAttribute("class","comImg");
					imgSwi=true;
				}
				comImg.src="./img/scissors.png";
				switch(lives)
				{
					case 5:
					{
						p[4].setAttribute("class","lives");	
						p[3].setAttribute("class","lives");
					}
					break;
					case 4:
					{
						p[3].setAttribute("class","lives");
						p[2].setAttribute("class","lives");
					}
					break;
					case 3:
					{
						p[2].setAttribute("class","lives");
						p[1].setAttribute("class","lives");
					}
					break;
					case 2:
					{
						p[1].setAttribute("class","lives");
						p[0].setAttribute("class","lives");
					}
					break;
					case 1:
						p[0].setAttribute("class","lives");
					break;
					case 0:
						h1.textContent="GAME OVER";
					break;
					}
				}
			
		}
		break;
		case "scissors" :
		{
			//rounds++;
			if(computerChoice==="paper")
			{
			//	alert("You win, computer chose paper");
				comImg.src="./img/paper.png";
				if(imgSwi==false)
				{
					comImg.setAttribute("class","comImg");
					imgSwi=true;
				}
				if(lives<5)
				lives++;
				computer.textContent="You win, Computer chose PAPER";
				switch(lives)
				{
					case 5:
					{
						p[4].setAttribute("class","lives");	
						p[3].setAttribute("class","lives");
					}
					break;
					case 4:
					{
						p[3].setAttribute("class","lives");
						p[2].setAttribute("class","lives");
					}
					break;
					case 3:
					{
						p[2].setAttribute("class","lives");
						p[1].setAttribute("class","lives");
					}
					break;
					case 2:
					{
						p[1].setAttribute("class","lives");
						p[0].setAttribute("class","lives");
					}
					break;
					case 1:
						p[0].setAttribute("class","lives");
					break;
					case 0:
						h1.textContent="GAME OVER";
					break;
				}
				humanScore++;
			}
			if(computerChoice==="scissors")
			{
			//	alert("Its a draw, computer chose scissors.")
				comImg.src="./img/scissors.png";
				if(imgSwi==false)
				{
					comImg.setAttribute("class","comImg");
					imgSwi=true;
				}
				computer.textContent="Its a draw, Computer chose SCISSORS";
			}
			if(computerChoice==="rock")
			{
				computerScore++;
				//if(lives>0)
				comImg.src="./img/scissors.png";
				if(imgSwi==false)
				{
					comImg.setAttribute("class","comImg");
					imgSwi=true;
				}
				lives--;
				computer.textContent="You lose, Computer chose SCISSORS";
				switch(lives)
				{
					case 4:
					{
						p[4].setAttribute("class","lost");
					}
					break;
					case 3:
					{
						p[3].setAttribute("class","lost");
						p[4].setAttribute("class","lost");
					}
					break;
					case 2:
					{
						p[2].setAttribute("class","lost");
						p[3].setAttribute("class","lost");
					}	
					break;
					case 1:
					{
						p[1].setAttribute("class","lost");
						p[2].setAttribute("class","lost");
					}
					break;
					case 0:
						p[0].setAttribute("class","lost");
					break;
					case -1:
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
				comImg.src="./img/paper.png";
				computer.textContent="Its a draw, computer chose PAPER";
				if(imgSwi==false)
				{
					comImg.setAttribute("class","comImg");
					imgSwi=true;
				}
			}
			if(computerChoice==="rock")
			{
				comImg.src="./img/rock.png";
				computer.textContent="You win, Computer chose ROCK";
				if(imgSwi==false)
				{
					comImg.setAttribute("class","comImg");
					imgSwi=true;
				}
				if(lives<5)
				lives++;
				switch(lives)
				{
					case 5:
					{
						p[4].setAttribute("class","lives");	
						p[3].setAttribute("class","lives");							
					}
					break;
					case 4:
					{
						p[3].setAttribute("class","lives");
						p[2].setAttribute("class","lives");
					}
					break;
					case 3:
					{
						p[2].setAttribute("class","lives");
						p[1].setAttribute("class","lives");
					}
					break;
					case 2:
						p[1].setAttribute("class","lives");
						p[0].setAttribute("class","lives");
					break;
					case 1:
						p[0].setAttribute("class","lives");
					break;
					case 0:
						h1.textContent="GAME OVER";
					break;
				}
			}
			if(computerChoice==="scissors")
			{
				computerScore++;
				comImg.src="./img/scissors.png";
				if(imgSwi==false)
				{
					comImg.setAttribute("class","comImg");
					imgSwi=true;
				}
				computer.textContent="You lose, computer chose SCISSORS ";
				if(lives>0)
				lives--;
				switch(lives)
				{
					case 4:
					{
						p[4].setAttribute("class","lost");
					
					}
					break;
					case 3:
					{
						p[3].setAttribute("class","lost");
					//	p[4].setAttribute("class","lost");
					}
					break;
					case 2:
					{
						p[2].setAttribute("class","lost");
						p[3].setAttribute("class","lost");
					}	
					break;
					case 1:
					{
						p[1].setAttribute("class","lost");
						p[2].setAttribute("class","lost");
					}
					break;
					case 0:
					{
						p[0].setAttribute("class","lost");
						p[1].setAttribute("class","lost");
					}
					break;
					case -1:
						h1.textContent="GAME OVER";
					break;
				}
			}
		}
		break;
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

