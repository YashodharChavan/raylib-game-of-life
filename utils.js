function copyArray(sourceArray, rows, cols) {
    const copy = [];

    for (let i = 0; i < rows; i++) {
        const copyRows = [];
        for (let j = 0; j < cols; j++) {
            copyRows.push(sourceArray[i][j]);
        }
        copy.push(copyRows);
    }

    return copy;
}

function initEmptyArray(rows, cols) {
    const emptyArray = [];

    for (let i = 0; i < rows; i++) {
        const copyRows = [];
        for (let j = 0; j < cols; j++) {
            copyRows.push(0);
        }
        emptyArray.push(copyRows);
    }

    return emptyArray;
}



module.exports = {
    copyArray,
    initEmptyArray,
}