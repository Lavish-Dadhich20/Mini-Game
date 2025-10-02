let userscore = 0;
let botscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscorepara = document.querySelector("#user-score");
const botscorepara = document.querySelector("#bot-score");


const genbotchoice = () => {
    const options = ["rock","paper","scissor"];
    const random = Math.floor(Math.random() * 3);
    return options[random];
};

const drawgame = () => {
    msg.innerText = "Draw";
    msg.style.backgroundColor = "#1a232d"; 
    msg.style.color = "white";
};

const showwinner = (userwin , userchoice , botchoice) => {
    if(userwin){
        userscore++;
        userscorepara.innerText = userscore;
        msg.innerText = `You Win! Your ${userchoice} beats ${botchoice}`;
        msg.style.backgroundColor = "#2fbe0b"; 
        msg.style.color = "white";
    }
    else {
        botscore++;
        botscorepara.innerText = botscore;
        msg.innerText = `You lose! Bot's ${botchoice} beats your ${userchoice}`;
        msg.style.backgroundColor = "#7e0202";
        msg.style.color = "white";
    }
};

const playgame = (userchoice) => {
    console.log("userchoice = ",userchoice);
    const botchoice = genbotchoice();
    console.log("bot choice =",botchoice);

    if(userchoice === botchoice){
        drawgame();
    }
    else {
        let userwin = true;
        if(userchoice === "rock"){
            userwin = botchoice === "paper" ? false : true;
        }
        else if(userchoice === "paper"){
            userwin = botchoice === "scissor" ? false : true;
        }
        else {
            userwin = botchoice === "rock" ? false : true;
        }
        showwinner(userwin,userchoice,botchoice);
    }
} ;

choices.forEach((choice) => {
    choice.addEventListener("click",() => {
        const userchoice = choice.getAttribute("id"); 
        console.log("choice was clicked",userchoice);
        playgame(userchoice);
    } )
});

