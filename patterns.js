// these patterns were generated from chatgpt for illustration and testing of game of life 
function initPuslarPattern(world) {
    const pulsar = [
        [0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1],
        [1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1],
        [1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1],
        [0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0],
        [1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1],
        [1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1],
        [1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0],
    ];
    const startRow = 18;
    const startCol = 18;

    for (let row = 0; row < pulsar.length; row++) {
        for (let col = 0; col < pulsar[row].length; col++) {
            world.lifeArray[startRow + row][startCol + col] = pulsar[row][col];
        }
    }
}

function initGliderPattern(world) {
    const pattern = [
        [0, 1, 0],
        [0, 0, 1],
        [1, 1, 1],
    ];

    const startRow = 10;
    const startCol = 10;

    for (let row = 0; row < pattern.length; row++) {
        for (let col = 0; col < pattern[row].length; col++) {
            world.lifeArray[startRow + row][startCol + col] = pattern[row][col];
        }
    }
}

function initBeaconPattern(world) {
    const pattern = [
        [1, 1, 0, 0],
        [1, 1, 0, 0],
        [0, 0, 1, 1],
        [0, 0, 1, 1],
    ];

    const startRow = 23;
    const startCol = 23;

    for (let row = 0; row < pattern.length; row++) {
        for (let col = 0; col < pattern[row].length; col++) {
            world.lifeArray[startRow + row][startCol + col] = pattern[row][col];
        }
    }
}

module.exports = {
    initPuslarPattern,
    initGliderPattern,
    initBeaconPattern,
}