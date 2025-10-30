//star class
export class Star {


    x = 50;
    y = 50;
    pencil;
    //constuctor
    constructor(canvas, pencil) {
        this.pencil = pencil;
        this.canvas = canvas
        this.x = canvas.width * Math.random();
        this.y = canvas.height * Math.random();
    }
    //draw stars
    draw(pencil) {
        this.pencil.beginPath();
        this.pencil.arc(this.x, this.y, 2, 0, 2 * Math.PI);
        this.pencil.fillStyle = "white";
        this.pencil.fill();
        this.pencil.closePath();
    }
    //recycle stars/restart stars
    move() {
        this.x += 5;
        if (this.x < 0) this.x = this.canvas.width;
        if (this.x > this.canvas.width) this.x = 0;
        if (this.y < 0) this.y = this.canvas.height;
        if (this.y > this.canvas.height) this.y = 0;
    }

}