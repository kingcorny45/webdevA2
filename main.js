const HomeBtn = document.getElementById("home");
const MiniGameBtn = document.getElementById("miniGame");
const HistoryBtn = document.getElementById("history");
const SurveyBtn = document.getElementById("survey");

const HomeSec = document.getElementById("homeLink");
const MiniGameSec = document.getElementById("miniGameLink");
const HistorySec = document.getElementById("historyLink");
const SurveySec = document.getElementById("SurveyLink");

const DEBUGMODE = false;

//Sections
function HidePage(){
	HomeSec.style.display = "none";
	HomeBtn.style.fontWeight = "normal";
	MiniGameSec.style.display = "none";
	MiniGameBtn.style.fontWeight = "normal";
	HistorySec.style.display = "none";
	HistoryBtn.style.fontWeight = "normal";
	SurveySec.style.display = "none";
	SurveyBtn.style.fontWeight = "normal";
	
}
HomeBtn.addEventListener("click",ToHome);
MiniGameBtn.addEventListener("click",ToMinigame);
HistoryBtn.addEventListener("click",ToHistory);
SurveyBtn.addEventListener("click",ToSurvey);
function ToHome(){
	HidePage();
	RestartGame(true);
	HomeSec.style.display = "block";
	HomeBtn.style.fontWeight = "bold";
	clearInterval(CountDownIntervals);
	clearInterval(PizzaOrderIntervals);
	clearInterval(MusicRepeaterIntervals);
	RepeatMusic(true);
}
function ToMinigame(){
	HidePage();
	RestartGame(true);
	MiniGameSec.style.display = "block";
	MiniGameBtn.style.fontWeight = "bold";
	clearInterval(CountDownIntervals);
	clearInterval(PizzaOrderIntervals);
	clearInterval(MusicRepeaterIntervals);
	RepeatMusic(true);
}

function ToHistory(){
	HidePage();
	RestartGame(true);
	HistorySec.style.display = "block";
	HistoryBtn.style.fontWeight = "bold";
	clearInterval(CountDownIntervals);
	clearInterval(PizzaOrderIntervals);
	clearInterval(MusicRepeaterIntervals);
	RepeatMusic(true);
}

function ToSurvey(){
	HidePage();
	RestartGame(true);
	SurveySec.style.display = "block";
	SurveyBtn.style.fontWeight = "bold";
	clearInterval(CountDownIntervals);
	clearInterval(PizzaOrderIntervals);
	clearInterval(MusicRepeaterIntervals);
	RepeatMusic(true);
}

//history
let PageNo = 1;
const MaxPage = 6;

const BackBtn = document.getElementById("ComicBack");
const ForwardBtn = document.getElementById("ComicForward");

const ComicVisual = document.getElementById("ComicVisual");
const Comic1 = document.getElementById("Comic1");
const CurrentComicPage = document.getElementById("CurrentComicPage");

const ComicImage = [
	"images/ComicStrip/ComicStrip1.png",
    "images/ComicStrip/ComicStrip2.png",
    "images/ComicStrip/ComicStrip3.png",
    "images/ComicStrip/ComicStrip4.png",
    "images/ComicStrip/ComicStrip5.png",
    "images/ComicStrip/ComicStrip6.png"
];

const ComicTexts = [
	"Once upon a time around 600bc. People were already making topped flatbreads.",
	"These topped flatbreads were especially famous back then to the middle and lower class people. Tho throughout the entirety of 2300 years, the topped flatbreads would eventually evolve into the pizza you see today!",
	"During the 1500s, thats when tomatoes were introduced and brought to Europe from America. Tho to those who has been sleeping under a rock, let me reveal a secret! Tomatoes were deemed poisonous soo.. these topped flatbreads obviously didnt have any tomatoes on them. YET..",
	"After the late 1700s, people then began asking themselves 'Oh tomatoes were poisonous? Are you sure? Check your answers and try again'. So yeah that is when pizzas finally had tomatoes on them! ",
	"During the 1800s, other toppings like cheese, basil, anchovies and other toppings became common. Because people thought to themselves 'Yo, why are tomatoes the only thing we should put on this piz- i mean topped flatBreads. Seems kinda... Topsists? Ha, get it? because.. ah whatever not funny >:(' Anyways yeah thats when people started giving the topped flatbreads different toppings",
	"Finally during 1889, the Margherita pizza was created. Becoming the most iconic pizzas ever made! The end. Now get out there knowing the history of pizzas!"	
];

BackBtn.addEventListener("click",BackComic);
ForwardBtn.addEventListener("click",ForwardComic);

function ForwardComic(){
	if(DEBUGMODE)console.log("Moveing Forward to the comic");
	if(PageNo < MaxPage) ChangeComicPanel(1);
}

function BackComic(){
	if(PageNo > 1) ChangeComicPanel(-1);
}

function ChangeComicPanel(PageChanger){
	
	PageNo += PageChanger;
	ComicVisual.src = ComicImage[PageNo - 1];
	ComicVisual.alt = "Page" + (PageNo);
	Comic1.textContent = ComicTexts[PageNo - 1];
	CurrentComicPage.textContent = PageNo + "/" + MaxPage;
	if(PageNo == 1) BackBtn.style.opacity = 0; else BackBtn.style.opacity = 1;
	if(PageNo == MaxPage) ForwardBtn.style.opacity = 0; else ForwardBtn.style.opacity = 1;
}


//Minigames
let PizzaOrder = [];
let PizzaIngredents = [
	"Dough",
	"Tomato Sauce",
	"Cheese",
	"Pepperoni",
	"Ham",
	"Pineapple",
	 "Mushroom",
	"Sausage",
	"Bacon"
];
let PizzaCurrentIngredients = [];

let Timer = 0;
let TimeBetweenOrders = 20;



const PizzaRecipe= {
    "Cheese_Pizza": [
        "Dough",
        "Tomato Sauce",
        "Cheese"
    ],

    "Pepperoni_Pizza": [
        "Dough",
        "Tomato Sauce",
        "Cheese",
        "Pepperoni"
    ],

    "Hawaiian_Pizza": [
        "Dough",
        "Tomato Sauce",
        "Cheese",
        "Ham",
        "Pineapple"
    ],

    "Mushroom_Pizza": [
        "Dough",
        "Tomato Sauce",
        "Cheese",
        "Mushroom"
    ],

    "Meat_Lover_Pizza": [
        "Dough",
        "Tomato Sauce",
        "Cheese",
        "Pepperoni",
        "Sausage",
        "Bacon"
    ]
};
let Score = 0;
let foul = 0;
let GameEnded = true; //CHANGE WHEN TESTING STUFF!
	let TutorialCompleted = false; //Set This to true if you want to skip the tutorial
	let TutorialStart = false;

const PlayButton = document.getElementById("PlayBtn");
PlayButton.addEventListener("click",StartGame);

function RestartGame(Forced){
	GameEnded = true;
	
	Score = 0;
	foul = 0;
	CurrentStep = 0;
	TutorialStep = 0;
	TimeBetweenOrders = 20;
	TutorialStart = false;
	ResetPizza();
	if(Forced) {
		PlayButton.style.display = "block";
		TutorialVisual.style.display = "none";
		TutLetsMakePizza = false;
		TutorialStart = false;
	}
	
	PizzaOrder = []; //Gives what the NPC wants
	PizzaCurrentIngredients = []; //Whats placed on the pizza
	UpdateorderList();
	
	Timer = 0;
}
let CountDownIntervals = setInterval(CountDown,100);
	let PizzaOrderIntervals = setInterval(CreatePizzaOrder,10000);
	let MusicRepeaterIntervals = setInterval(RepeatMusic,500);
function StartGame(){
	if(DEBUGMODE) console.log("Play clicked");
	PlayingMusic = true;
	clearInterval(CountDownIntervals);
	clearInterval(PizzaOrderIntervals);
	clearInterval(MusicRepeaterIntervals);
	CountDownIntervals = setInterval(CountDown,100);
	PizzaOrderIntervals = setInterval(CreatePizzaOrder,10000);
MusicRepeaterIntervals = setInterval(RepeatMusic,500);
	RepeatMusic();
	
	RestartGame();
	
	
	PlayButton.style.display = "none";
	if(TutorialCompleted == false){
		 StartTutorial();
		return;
	}
	Timer = 20;
	GameEnded = false;
	CreatePizzaOrder();
	
}

const TutorialVisual = document.getElementById("Tutorial");
function StartTutorial(){
	TutorialStart = true;
	TutorialSequence();
}
let TutorialStep = 0;
let CurrentStep = TutorialStep;
let GoToNextTutStep = false; //Controls When the next tutorial step is initiated dud
let TutLetsMakePizza = false; //Shows when the player can touch the buttons!

function TutorialSequence(){
	if(!TutorialStart) return;
	if(TutorialStep > 10){
		Timer = 20;
	TutorialCompleted = true;
	GameEnded = false;
	TutorialVisual.style.display = "none";
	CreatePizzaOrder();
	return;
	}
	let TutorialGuyPresent = false;
	TutLetsMakePizza = false; 
	switch(TutorialStep){
	case 0:
	ChangeTutorialText("Welcome to this game, Wanna make a pizza? First lets see if you can make a cheese pizza. Check the recipe below the ingredient buttons. Click my chatbubble to start!");
    
	TutorialGuyPresent = true;
	if(GoToNextTutStep) TutorialStep++;
	break;

	case 1:
		if(TutorialStep != CurrentStep) {
			CurrentStep = TutorialStep;
			CreatePizzaOrder("Cheese_Pizza");
		}
		TutLetsMakePizza = true; 
		if(GoToNextTutStep) TutorialStep++;
		break;

	case 2:
		 ChangeTutorialText("Congrats on making the cheese pizza. Now attempt to make a pepperoni pizza. Remember, the recipe is below the buttons");
		TutorialGuyPresent = true;
		if(GoToNextTutStep) TutorialStep++;
		break;

	case 3:
		if(TutorialStep != CurrentStep) {
			CurrentStep = TutorialStep;
			CreatePizzaOrder("Pepperoni_Pizza");
		}
		TutLetsMakePizza = true; 
		if(GoToNextTutStep) TutorialStep++;
		break;

	case 4:
		ChangeTutorialText("Awesome! Now we all know how we feel about hawaiian pizza. But a pizza is a pizza. So create it now");
		TutorialGuyPresent = true;
		if(GoToNextTutStep) TutorialStep++;
		break;

	case 5:
		if(TutorialStep != CurrentStep) {
			CurrentStep = TutorialStep;
			CreatePizzaOrder("Hawaiian_Pizza");
		}
		TutLetsMakePizza = true; 
		if(GoToNextTutStep) TutorialStep++;
		break;

	case 6:
		ChangeTutorialText("Incredible! Now make a mushroom pizza");
		TutorialGuyPresent = true;
		if(GoToNextTutStep) TutorialStep++;
		break;

	case 7:
		if(TutorialStep != CurrentStep) {
			CurrentStep = TutorialStep;
			CreatePizzaOrder("Mushroom_Pizza");
		}
		TutLetsMakePizza = true; 
		if(GoToNextTutStep) TutorialStep++;
		break;

	case 8:
		ChangeTutorialText("Well done! Now finally, create the meat lover pizza!");
		TutorialGuyPresent = true;
		if(GoToNextTutStep) TutorialStep++;
		break;

	case 9:
		if(TutorialStep != CurrentStep) {
			CurrentStep = TutorialStep;
			CreatePizzaOrder("Meat_Lover_Pizza");
		}
		TutLetsMakePizza = true; 
		if(GoToNextTutStep) TutorialStep++;
		break;
	case 10:
		ChangeTutorialText("you passed! From now on, you will recieve a countdown. The more pizzas you do, the less time you get. Mess up the pizza 3 times or lost all your time will be game over. Goodluck out there.");
		TutorialGuyPresent = true;
		if(GoToNextTutStep) TutorialStep++;
		break;	
	}
	GoToNextTutStep = false;
	if(TutorialGuyPresent == true) TutorialVisual.style.display = "block"; else TutorialVisual.style.display = "none";
	
	setTimeout(TutorialSequence, 10);
	
	
}
const TutorialText = document.getElementById("TutorialText");
const TutorialChatBubble = document.getElementById("TutorialDialouge");
TutorialChatBubble.addEventListener("click",MoveOnTutorial);
function ChangeTutorialText(txt){
	TutorialText.textContent = txt;
	
}
function MoveOnTutorial(){
	GoToNextTutStep = true;
}


//THE BUTTON STUFF
const DoughButton = document.getElementById("DoughBtn");
const CheeseButton = document.getElementById("CheeseBtn");
const TomatoButton = document.getElementById("TomatoBtn");
const PepperoniButton = document.getElementById("PepperoniBtn");
const HamButton = document.getElementById("HamBtn");
const PineappleButton = document.getElementById("PineappleBtn");
const BaconButton = document.getElementById("BaconBtn");
const SausageButton = document.getElementById("SausageBtn");
const MushroomButton = document.getElementById("MushroomBtn");

const SumbitButton = document.getElementById("SubmitBtn");
const TrashButton = document.getElementById("TrashBtn");

DoughButton.addEventListener("click", function(){Placeingredients("Dough");});
CheeseButton.addEventListener("click", function(){Placeingredients("Cheese");});
TomatoButton.addEventListener("click",function(){Placeingredients("Tomato Sauce");});
PepperoniButton.addEventListener("click",function(){Placeingredients("Pepperoni");});
HamButton.addEventListener("click", function(){Placeingredients("Ham");});
PineappleButton.addEventListener("click",function(){Placeingredients("Pineapple");});
BaconButton.addEventListener("click",function(){Placeingredients("Bacon");});
SausageButton.addEventListener("click",function(){Placeingredients("Sausage");});
MushroomButton.addEventListener("click",function(){Placeingredients("Mushroom");});

SumbitButton.addEventListener("click",SubmitOrder);
TrashButton.addEventListener("click",ResetPizza);

const PizzaContainer = document.getElementById("Pizza");
const IngredientImage = document.getElementById("PizzaContent");


let IngredientAudio = new Audio();


function Placeingredients(Ingredients){//During game. Player place ingredients.

if(GameEnded && !TutLetsMakePizza) return;
	for(let i = 0;i < PizzaCurrentIngredients.length;i++){
		if(PizzaCurrentIngredients[i] == Ingredients) return; //Ingredients already exist. Yes
		
	}
	if(DEBUGMODE)console.log(Ingredients);
	if(PizzaIngredents.includes(Ingredients)){
		if(NewPizza){
			NewPizza = false;
			
			let Clones = document.querySelectorAll(".IngClone");
	
			Clones.forEach(function(Clone){
				Clone.remove();
			});
			
		}
		if(IsMobile()) PizzaContainer.style.left = 21 + "em";
		else PizzaContainer.style.left = 0;
		
		PizzaCurrentIngredients.push(Ingredients);
		let NewIngr = IngredientImage.cloneNode(true);
		NewIngr.removeAttribute("id");
		NewIngr.classList.add("IngClone");
		NewIngr.style.display = "block";
		NewIngr.alt = Ingredients;
		IngredientAudio = new Audio("audio/Sounds/" + Ingredients + ".mp3");
		IngredientAudio.play();
		IngredientAudio.volume = 0.8;
		NewIngr.src = "images/PizzaMiniGame/" + Ingredients +".png";
		PizzaContainer.appendChild(NewIngr);
	}
	else console.log("The Ingredient isnt found");

}




function ResetPizza(){ //This will be activated After submitting order or restarting order if player made a mistake. DONT WASTE THE PIZZAS HOW DARE U
	PizzaContainer.style.left = -100 + "em";
	NewPizza = true;
	PizzaCurrentIngredients = [];
	
	

}
let NewPizza = true;


function CreatePizzaOrder(ForcePizzaName){
	if(GameEnded && !TutorialStart) return;
	let PizzaName = "Cheese Pizza";
	if(ForcePizzaName == null){
		if(!TutorialCompleted) return;
		let PossiblePizzaOrder = Math.floor(Math.random() * 5) + 1;
		
		
		
		switch(PossiblePizzaOrder){
			case 1:
				PizzaName = "Cheese_Pizza";
				break;
			case 2:
				PizzaName = "Pepperoni_Pizza";
				break;
			case 3:
				PizzaName = "Hawaiian_Pizza";
				break;
			case 4:
				PizzaName = "Mushroom_Pizza";
				break;
			case 5:
				PizzaName = "Meat_Lover_Pizza";
				break;
			
		}
		if(DEBUGMODE) console.log("YOUR NEXT PIZZA IS " + PizzaName);
	PizzaOrder.push(PizzaName);
	UpdateorderList();
	}
	else{
		
		PizzaName = ForcePizzaName; 
		if(DEBUGMODE) console.log("YOUR NEXT PIZZA IS " + PizzaName + " THIS IS NAMELESS");
		PizzaOrder.push(PizzaName);
		UpdateorderList();
	}
	
}


const MusicPleaseShutUp = false;
const Music = new Audio("audio/Music.mp3");
let PlayingMusic = false;
function RepeatMusic(Stop){
	if(!PlayingMusic) return;
	if(Stop){
		PlayingMusic = false;
		Music.pause();
		Music.currentTime = 0;
		return;
		
	}
	
	if(Music.currentTime > 29 || Music.currentTime==0 && !MusicPleaseShutUp){
		Music.pause();
		Music.currentTime = 0;
		Music.play();
	} 
	Music.volume = 0.6;
	
}

const TimerVisual = document.getElementById("TimerInt");
let Highscore = 0;

function CountDown(){
	TimerVisual.textContent = Math.round(Timer);
	if(GameEnded) return;
	Timer -= 0.1;
	if(Score > Highscore) Highscore = Score;
	ScoreContent.textContent = "Score: " + Score + "/ Foul: " + foul + " /HIGHSCORE: " + Highscore;
	if(Timer <= 0 || foul > 2){
		if(GameEnded) return;
		if(foul > 2){
			ResultAudio = new Audio("audio/Sounds/Lost.mp3");
		}
		else{
			ResultAudio = new Audio("audio/Sounds/TimesUp.mp3");
			
		}
		ScoreContent.textContent = "FINAL Score: " + Score + "/ Foul: " + foul;
		ResultAudio.play();
		GameLost();
		
	} 
	
}

function GameLost(){
	GameEnded = true;
	RestartGame(true);
	//StartGame();
}
let CurrentOrderVisual = [];

const OrderContainer = document.getElementById("OrderContainer");
const PizzaOrderId = document.getElementById("PizzaOrder");


const ScoreContent = document.getElementById("MiniGameScore");

function IsMobile(){
	if(DEBUGMODE && window.innerWidth <= 800) console.log("This is mobile mode!");
    return window.innerWidth <= 800;
}


function UpdateorderList(){
	
	CurrentOrderVisual = [];
	let SpaceAway = 10;
	if(IsMobile()) SpaceAway = 3;
	let orderClone = document.querySelectorAll(".OrderClone");
	
	orderClone.forEach(function(orderClone){
		orderClone.remove();
	});
	
	//DeleteAllClone;
	for(let i = 0;i<PizzaOrder.length;i++){
		//CreatePizza;
		let NewOrder = PizzaOrderId.cloneNode(true);
		NewOrder.removeAttribute("id");
		NewOrder.classList.add("OrderClone");
		NewOrder.style.display ="block";
		if(IsMobile()) NewOrder.style.left = (SpaceAway * (i)) + "em";
		else NewOrder.style.left = (SpaceAway * (i + 1)) + "em";
		let Img = NewOrder.querySelector(".OrderImg");
		
		Img.src = "images/PizzaMiniGame/" + PizzaOrder[i] + ".png";
		Img.alt = PizzaOrder[i];
		Img.title = PizzaOrder[i] + "Order";
		CurrentOrderVisual.push(PizzaOrder[i]);
		OrderContainer.appendChild(NewOrder);
	}
}

let ResultAudio = new Audio();
function SubmitOrder(){
	if(GameEnded && TutLetsMakePizza == false) return;
	if(PizzaOrder.length == 0) return;
	let Correct = true;
	
	//Checking period
	
	
	
	if(PizzaCurrentIngredients.length != PizzaRecipe[PizzaOrder[0]].length) Correct = false;
	else {
		for(let i = 0;i<PizzaRecipe[PizzaOrder[0]].length;i++){
		

		if(PizzaCurrentIngredients[i] != PizzaRecipe[PizzaOrder[0]][i]) Correct = false;
	}

	}
	
	
	
	
	ResetPizza();
	if(!GameEnded){
		if(DEBUGMODE)console.log("This order is GONE");
		PizzaOrder.shift();
		if(PizzaOrder.length < 1) CreatePizzaOrder();
	}
	//if(DEBUGMODE) console.log("The order is  " + PizzaOrder);
	
	if(Correct == false){
		//Play Wrong Noise
		ResultAudio = new Audio("audio/Sounds/Wrong.mp3");
		ResultAudio.play();
		if(GameEnded) return;
		Score -= 500;
		
		if(DEBUGMODE) console.log("You got the order WRONG!");
		TimeBetweenOrders += 1; //If this is your first ever pizza. Well u need to be checked 0_o. JOKES
		foul += 1;
	}
	else{
		ResultAudio = new Audio("audio/Sounds/Correct.mp3");
		ResultAudio.play();
		if(!TutorialCompleted){
			GoToNextTutStep = true;
			PizzaOrder.shift();
			UpdateorderList();
			return;
		}
		Score += Math.round(100 + Timer * 5);
		TimeBetweenOrders -= 0.1;
		if(DEBUGMODE) console.log("You got the order right!");
		
	}
	
	
	
	UpdateorderList();
	Timer = TimeBetweenOrders;
	
}

	
	
	
	
	
	

