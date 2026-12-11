"use strict";

const button = document.getElementById('start-button');

const maleWrestlers = [
    {image: "wrestlers/male/cmpunk.jpeg", 
     alertText: "I'm the best in the world",
     subText: "CM Punk"
    },
    {image: "wrestlers/male/codyrhodes.jpeg", 
     alertText: "What do you wanna talk about?",
     subText: "Cody Rhodes"
    },
    {image: "wrestlers/male/kennyomega.jpeg", 
     alertText: "Good day and BANG!",
     subText: "Kenny Omega"
    },
    {image: "wrestlers/male/mjf.jpeg", 
     alertText: "I'm better than you and you know it!",
     subText: "MJF"
    }
];

const femaleWrestlers = [
    {image: "wrestlers/female/becky.jpeg", 
     alertText: "I'm the Man!",
     subText: "Becky Lynch"
    },
    {image: "wrestlers/female/mercedesmone.jpeg", 
     alertText: "The blueprint is in the building!",
     subText: "Mercdes Mone"
    },
    {image: "wrestlers/female/tonistorm.jpeg", 
     alertText: "It's Timeless Toni Storm!",
     subText: "Toni Storm"
    }
];


function create(){
    alert("With Wrestlemania 50 this year, it's time to see who will be facing the world champ in the main event!")

      //Choosing the first name of your wrestler
    const firstName = prompt(`"First name? `, ["Austin"]);

    //Chooseing the last name of your wrestler
    const lastName = prompt(`Last name? `, ["Reigns"]);
    //gender of wrestler
    const gender = prompt(`Man or Woman wrestler?`, []);
    const cleanGender = gender.toLowerCase().trim();  //this will convert Gender input to lowercase and eliminate whitespace

    //Picking a wrestler nickname, like "The American Nightmare" Cody Rhodes
    const nickName = prompt(`Choose an adjective? `, ["Glorious"]);

    //finishing move prompt
    const finishingMove = prompt(`What is the name of your finishing move?`, ["Rock Bottom"]);

    let opposingWrestler = "";

    switch(cleanGender){ //this gives the random opponeent image bases on weather they are male or female
        case "man":
        case "male":
            const randomMale = Math.floor(Math.random() * maleWrestlers.length);
            opposingWrestler = maleWrestlers[randomMale];
            break;
        case "woman":
        case "female":
            const randomFemale = Math.floor(Math.random() * femaleWrestlers.length);
            opposingWrestler = femaleWrestlers[randomFemale];
            break;
        default:
            alert("Please enter man or woman");
            break; //figure out how to get this to go back to gender if they don't put in a gender
    }
    //loading opponent
    alert(`Finding match opponent for ${nickName} ${firstName} ${lastName}...almost ready!`);
    console.log("Chosen wrestler:", opposingWrestler);
    document.getElementById('wrestler-image').src = opposingWrestler.image;
    document.getElementById('wrestler-info').textContent = opposingWrestler.alertText;
};
//event listener for when the button is clicked to start input prompts to create wrestler
button.addEventListener("click", create)




//step 8 need to tinker some on this section
/** 
console.log("trainingYears:", trainingYears, typeof trainingYears);
console.log("years", years, typeof years);

const powerLevel = years * 10;
console.log("powerLevel", powerLevel, typeof powerLevel);

//step 9
const fightMonsters = confirm(`Does ${charName} like fightng monsters? 
    Click OK for Yes 
    Click Cancel for NO`)
console.log("fightMonsters", fightMonsters, typeof fightMonsters);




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
