"use strict";

const button = document.getElementById('start-button')

function create(){
    alert("With MegaWrestlingMania 60 this year, it's time to see who will be facing the world champ in the main event!")

      //Choosing the first name of your wrestler
    const firstName = prompt(`"First name? `, ["Austin"]);

    //Chooseing the last name of your wrestler
    const lastName = prompt(`Last name? `, ["Reigns"]);
    //gender of wrestler
    const gender = prompt(`Man or Woman wrestler?`, ["Man/Woman"]);
    cleanGender = gender.toLowercase().trim();

    //Picking a wrestler nickname, like "The American Nightmare" Cody Rhodes
    const nickName = prompt(`Choose an adjective? `, ["Glorious"]);

    //finishing move prompt
    const finishingMove = prompt(`What is the name of your finishing move?`, ["Rock Bottom"]);
}; 
//event listener for when the button is clicked to start input prompts to create wrestler
button.addEventListener("click", create)

function wrestlerImage(){
    const imgElement = document.getElementById('wrestier-image')
}
//this will convert Gender input to lowercase and eliminate whitespace


//Using switch to show specifc images of potential opponenet based on which gender they choose
switch(cleanGender){
    case "man":
    case "male":
        imgElement = [
        //cmpunk
        //cody
        //mjf
        //kenny omega
        ];
        break;
    case "woman":
    case "female":
        imgElement = [
        //becky
        //toni
        //mercedes
        //rhea
        ];
        break;
    default:
        alert("Please enter man or woman");
        return;
}

//this gives the random opponeent image bases on weather they are male or female
const randomIndex = math.floor(math.random() * imgElement.length);


//need to add a random image of the wrestler they are facing depending on if they are man or woman wrestler, need to grab about 8 images

//step 8 need to tinker some on this section
/** const trainingYears = prompt(`How many years have you been training? `, [10]);
const years = Number(trainingYears);
console.log("trainingYears:", trainingYears, typeof trainingYears);
console.log("years", years, typeof years);

const powerLevel = years * 10;
console.log("powerLevel", powerLevel, typeof powerLevel);

//step 9
const fightMonsters = confirm(`Does ${charName} like fightng monsters? 
    Click OK for Yes 
    Click Cancel for NO`)
console.log("fightMonsters", fightMonsters, typeof fightMonsters);


//step 10
alert(`Gathering magic for ${charName}...almost ready!`);

//step 11
let finalStory = alert(`=========================
    Name: ${nickName} ${charName}
    Superpower: ${superpower}
    Power Level: ${powerLevel}
    Monster fighter: ${fightMonsters}

    In Forbidden Greens, a hero named ${firstName} and 
    his trusty companion ${nickName} battle evil
    with the power of ${finishingMove}! 
   

    =======================`); **/
