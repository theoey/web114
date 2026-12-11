/**Joseph Harris Final Project JS 12/10/26**/
"use strict";

const button = document.getElementById('start-button');

const maleWrestlers = [
    {image: "wrestlers/male/cmpunk.jpeg", //the Goat
     alertText: "I'm the best in the world",
     subText: "CM Punk"
    },
    {image: "wrestlers/male/codyrhodes.jpeg", //the current standard
     alertText: "What do you wanna talk about?",
     subText: "Cody Rhodes"
    },
    {image: "wrestlers/male/kennyomega.jpeg", //Best Bout Machine
     alertText: "Good day and BANG!",
     subText: "Kenny Omega"
    },
    {image: "wrestlers/male/mjf.jpeg", //The future CM Punk
     alertText: "I'm better than you and you know it!",
     subText: "MJF"
    }
];

const femaleWrestlers = [
    {image: "wrestlers/female/becky.jpeg", //No woman compares on the mic
     alertText: "I'm the Man!",
     subText: "Becky Lynch"
    },
    {image: "wrestlers/female/mercedesmone.jpeg", //Consistently puts out banger matches
     alertText: "The blueprint is in the building!",
     subText: "Mercdes Mone"
    },
    {image: "wrestlers/female/tonistorm.jpeg", //the most creative woman wrestler on the planet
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
    const nickname = prompt(`Choose an adjective? `, ["Glorious"]);

    //finishing move prompt
    const finishingMove = prompt(`What is the name of your finishing move?`, ["Rock Bottom"]);
    //how many years you've been a pro wrestler
    const yearsPro = prompt(`How many years in the ring?`, []);

    let opposingWrestler = "";

    switch(cleanGender){ //this gives the random opponeent image based on weather they are male or female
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
            break; 
    }
    //loading opponent
    alert(`Finding match opponent for ${nickname} ${firstName} ${lastName}...almost ready!`);
    console.log("Chosen wrestler:", opposingWrestler);
    document.getElementById('wrestler-image').src = opposingWrestler.image;
    document.getElementById('wrestler-info').textContent = opposingWrestler.alertText;
    document.getElementById('wrestler-subtext').textContent = opposingWrestler.subText;


    //Match promo for main event
    let finalMatch = alert(`
        Name: ${nickname} ${firstName} ${lastName}
        Finishing Move: ${finishingMove}
        Years wrestling: ${yearsPro}

        At Wrestlemania 50, 
        you'll face challenger ${opposingWrestler.subText} 
        and battle for the World Heavyweight Championship!`);
};
//event listener for when the button is clicked to start input prompts to create wrestler
button.addEventListener("click", create)


