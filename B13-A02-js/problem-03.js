function finalScore(omr) {
    if (typeof omr !== 'object' || typeof omr === 'number' || typeof omr === 'array' || typeof omr === 'string' || typeof omr === 'null') {
        return 'Invalid';
    }
    if (omr.right + omr.wrong + omr.skip !== 100) {
        return 'Invalid';
    }
    let total = omr.right*1 + omr.skip*0;
    let score = total - omr.wrong*0.5;
    return Math.round(score);
}
console.log(finalScore({ right: 67, wrong: 23, skip: 10 }));
console.log(finalScore({ right: 80, wrong: 25, skip: 0 }));