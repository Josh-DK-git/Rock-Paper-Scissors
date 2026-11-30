console.log("Hello World");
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


console.log(getComputerChoice());
