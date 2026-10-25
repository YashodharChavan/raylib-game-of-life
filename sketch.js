const r = require("raylib");
const p = require("./patterns");
const u = require("./utils");

function setup() {
    const world = {
        windowWidth: 600,
        windowHeight: 600,
        rows: 50,
        cols: 50,
    };

    world.lifeArray = u.initEmptyArray(world.rows, world.cols);

    // initialize the patterns here
    p.initPuslarPattern(world);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.windowWidth, world.windowHeight, "GAME OF LIFE");
    r.SetTargetFPS(5);

    return world;
}

function drawLifeGrid(world) {
    const cellSide = world.windowWidth / world.cols;

    for (let row = 0; row < world.rows; row++) {
        for (let col = 0; col < world.cols; col++) {
            const posX = col * cellSide;
            const posY = row * cellSide;
            const current = world.lifeArray[row][col];
            const color = current ? r.BLACK : r.WHITE;

            r.DrawRectangle(posX, posY, cellSide, cellSide, color);
        }
    }
}

function updateCell(world, nextGenArray, currGenArray, row, col) {
    let neighbours = 0;
    const currentCell = currGenArray[row][col];

    const rowStart = Math.max(0, row - 1);
    const rowEnd = Math.min(world.rows - 1, row + 1);

    const colStart = Math.max(0, col - 1);
    const colEnd = Math.min(world.cols - 1, col + 1);

    for (let i = rowStart; i <= rowEnd; i++) {
        for (let j = colStart; j <= colEnd; j++) {
            if (i === row && j === col) continue;
            neighbours += currGenArray[i][j];
        }
    }

    if(neighbours === 2 && currentCell || neighbours === 3) {
        nextGenArray[row][col] = 1;
        return;
    }
    
    nextGenArray[row][col] = 0;
}

function updateLifeGrid(world) {
    const nextGenArray = u.copyArray(world.lifeArray, world.rows, world.cols);

    for (let row = 0; row < world.rows; row++) {
        for (let col = 0; col < world.cols; col++) {
            updateCell(
                world,
                nextGenArray,
                world.lifeArray,
                row,
                col,
            );
        }
    }

    world.lifeArray = nextGenArray
}

function isRunning() {
    return !r.WindowShouldClose();
}

function draw(world) {
    r.BeginDrawing();

    drawLifeGrid(world);

    r.EndDrawing();
}

function update(world) {
    updateLifeGrid(world);
}

function tearDown() {
    r.CloseWindow();
}

module.exports = {
    setup,
    isRunning,
    draw,
    update,
    tearDown,
};
