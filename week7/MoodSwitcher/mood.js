//Joseph Harris Week 7 11/26/26

"use strict";

const paragraph = document.querySelector('#quote'); //kept getting errors initially on this part in the console; I tried the single ticks and boom, got it
const heading = document.querySelector('#title');
const div = document.querySelector('#buttons');


// Step 2: Create the Moods Configuration Object

// This object holds the background color, text color, and message for each mood

const moods = { //I know my color choice is odd, but I wanted to try some fun pairings lol

    happy:  {

        name:"Happy",

        bg: '#FFD700',

        text: '#bd26b0',

        message: 'Warm smiles and the suns kisses!'

        },

    calm: {

        name:"Calm",

        bg: '#F54927',

        text: '#27D3F5',

        message: 'Calm thoughts and peaceful mind!'
    },

    angry: {

        name:"Angry",

        bg: '#6E5E5B',

        text: '#5B6B6E',

        message: 'Scowl and red in the face!'
    },

    sleepy: {

        name:"Sleepy",

        bg: '#CF78C1',

        text: '#78CF86',

        message: 'Zzzzzzzzzzz!'
    }
};

function handleMoodButtonClick(moodClick) {
    if (moodClick.target.classList.contains('mood-btn')){
        const mood = moodClick.target.getAttribute('data-mood');
        const moodSettings = moods[mood];

        document.body.style.backgroundColor = moodSettings.bg; 
        document.body.style.color = moodSettings.text;
        paragraph.textContent = moodSettings.quote;
        document.title = moodSettings.name;

        console.log("Mood selected:", mood); //writes out to the console log, stating which mood was just clicked on
        console.log("Mood settings:", moodSettings); //Also writes out to the console log, message for each button will be found here (and other deets)
        }
    }
div.addEventListener('click', handleMoodButtonClick);