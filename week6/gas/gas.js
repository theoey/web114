//Joseph Harris 11/15/26 gas.js

"use strict";

function CalcGasAvg (){ //the function that will intake gas totals and spit out the average after inputs
    let total = 0;
    let weeks = 0;
    let gasWeek = prompt("Enter your first week's gas total. Enter -1 when you are done."); //gasWeek isn't the best name for a variable, but I'm tired

while (gasWeek !== null){
    const totalAmount = Number(gasWeek); //use Number to make sure it doesn't accept input as a string...that would be bad. 

    if (totalAmount === -1){ //this is the command to quit putting gas totals in
        break; 
    }

    if (typeof totalAmount === "number" && totalAmount >= 0) { //this section is where the totals are added together and the weeks get incremented
        total = total + totalAmount;
        weeks++
    } else{
        alert("Enter a $ amount or -1"); //gotta make sure the end user knows they got 2 options, don't go trying something crazy, user. 
    }
    gasWeek = prompt("Enter your next week's gas total. Enter -1 when you are done.");
}
if (weeks === 0){ //If they don't enter any weeks, might as well let them know and just quit the program. 
    alert("You entered no weeks.");
    return 0;
}

const average = total / weeks; //MATHS
alert(`${username}'s average weekly gas bill is $ ${average}`); //I really like that const's let you use the variables like this
alert(`You entered ${weeks} gas totals.`);
return average; //unsure on this, make sure to test....tested, worked great. Yay me!
}


let username = prompt("Enter your name");

if(username !== null){
    username = username.trim(); //here's the trim method. 

    if (username === "") {
        alert("Invalid. Can't leave this blank.");
    } else{
        alert(`Hi, ${username}!`);
    }
} else {
    alert("You cancelled the name prompt");
}

CalcGasAvg(); //call's the function where users input name, gas totals, increment amount of inputs as weeks, and spits out the average.
//God I ohpe I didn't overengineer this...but I'm a rookie, gotta learn. 

