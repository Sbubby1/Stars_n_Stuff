//get canvas from html
let canvas = document.getElementById("myCanvas");
let pencil = canvas.getContext("2d"); // This gives you the drawing context, like a pencil

//import star class
import { Star } from "./star.js";

let mySpecialStar = new Star(canvas, pencil);
mySpecialStar.draw();

let myVerySpecialStar = new Star(canvas, pencil);
myVerySpecialStar.draw();

let myAmazingStar = new Star(canvas, pencil);
//star array
let stars = [
    mySpecialStar,
    myVerySpecialStar,
    myAmazingStar,
    
];
//many a stars for loop
for(let i = 0; i < 400; i++) {
    let star = new Star(canvas, pencil)
    stars.push(star)
}
//loops
function gameLoop() {
    


    //erase the canvas
    pencil.clearRect(0, 0, canvas.width, canvas.height);
    //move stars
    for(let i = 0; i < stars.length; i++) {
        stars[i].move();
        stars[i].draw();
    }



}

setInterval(gameLoop, 50);



