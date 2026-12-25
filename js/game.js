class Game {
    constructor() {

    }

    update() {

    }

    drawBackground() {
        push()
        // score band at top
        fill('black')
        rect(0, 0, cc.LOGICAL_W, cc.BAND_HEIGHT)
        // blue sky bands, last one is green ground band
        for (let ii=0; ii<11; ii++) {
            const yy = (ii + 1) * cc.BAND_HEIGHT
            fill(cc.SKY_BANDS[ii])
            rect(0, yy, cc.LOGICAL_W, cc.BAND_HEIGHT)
        }

        pop()
    }

    draw() {
        scale(cc.SCALE_X, cc.SCALE_Y)
        this.drawBackground()
    }
}
