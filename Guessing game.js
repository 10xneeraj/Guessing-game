
// Guesssing A number game.

const max = Number(prompt("Enter the max number"));

const random = Math.floor(Math.random()*max) +1;
let guess = prompt("Enter your guess");

while(true){
    if(guess === "quit"){
    console.log("You have quit the app");
    break;
    }
    guess = Number(guess);
    if(guess===random){
        console.log("Congratulations! You guessed it right");
        alert("Congratulations! You guessed it right");
        break;
    }
    else if(guess<random){
        console.log("Too low");
        guess = prompt("Enter your guess");
    }
     else(guess>random)
        console.log("Too high");
        guess = prompt("Enter your guess");
}