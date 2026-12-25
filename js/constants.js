let cc = {
    CANVAS_W : 640,
    CANVAS_H : 480,
    LOGICAL_W: 160,
    LOGICAL_H: 192,
    SCALE_X: 4,
    SCALE_Y: 2.5,
    BAND_HEIGHT: 16,    // (12 horizontal bands total: 1 black top HUD bar + 10 sky bands + 1 green ground band = 192 scanlines)
	GUN_X: 76,          // (In Atari PMG coordinates, the gun sits at 124, and the visible left edge of a standard playfield is 48 ($30), so 124 - 48 = 76 in logical 0–160 screen space).

	START_TIME: 120,            // seconds
	WAVE_DURATION: 30,          // 30 seconds
	WAVE_CLEAR_BONUS: 50,       // 50 points
	POINTS_PER_BONUS_SEC: 15,   // every 15 points drained adds +1 second

    HUD_BG : "#000000", //(Black)
    SKY_BANDS : //(11 entries from TCOLB, top-to-bottom):
    [
        "#1a2c6c", //(CLBLUE)
        "#283c82", //(CLLBLU)
        "#2e448c", //(CLBLUE+2)
        "#3c54a2", //(CLLBLU+2)
        "#445cac", //(CLBLUE+4)
        "#546ec2", //(CLLBLU+4)
        "#5c76cc", //(CLBLUE+6)
        "#6e8ae2", //(CLLBLU+6)
        "#7692ec", //(CLBLUE+8)
        "#8aa6ff", //(CLLBLU+8)
        "#489638" //(CLGREN+8 — Ground strip at the bottom)
    ],

    ROW_COLORS : //(8 entries from TCOLP for enemy lanes 0–7):
        ['#888888', '#a89028', '#b85c28', '#b83c48', '#a84888', '#844ca8', '#5c58b8', '#3c68b8'],


    GUN_COLOR: "#c84c58",       //(CLRED+8)
    MISSILE_COLOR: "#eeeeee",   //(CLGREY+10)
    HUD_COLORS: {
        Score: "#44882c",       //(Green)
        HighScore: "#b43844",   //(Red)
        Time: "#a89028"         //(Gold)
    },

    debug         : false,
    frameRate     : 60,

    sprites: {
        //"mariowalk1" : { "path" : "assets/mario walk 1.png"},
    },
    spritesheets: {
        //"test" : { "path" : "assets/test.png"},
    },
    fonts: {
        //"freesandbold" :  { "path" : "assets/fonts/FreeSansBold.ttf"},
    },
    sounds : {
        //"shootsound"     : { "path" : "assets/player/player_bullet/player_shoot.mp3"},
    },
}
