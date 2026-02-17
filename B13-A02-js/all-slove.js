function newPrice(currentPrice, discount) {
    if (typeof currentPrice !== 'number' || typeof discount !== 'number') {
        return 'Invalid';
    }
    if (discount < 0 || discount > 100) {
        return 'Invalid';
    }
    const discountAmount = (currentPrice * discount) / 100;
    const newPrice = currentPrice - discountAmount;
    return newPrice.toFixed(3);
}



function validOtp(otp) {
    if (typeof otp !== 'string' || typeof otp === 'number' || typeof otp === 'array' || typeof otp === 'object') {
        return 'Invalid';
    }
    if (otp.length !== 8 || !otp.startsWith('ph-')) {
        return false;
    }
    return true;
}



function finalScore(omr) {
    if (typeof omr !== 'object' || typeof omr === 'number' || typeof omr === 'array' || typeof omr === 'string') {
        return 'Invalid';
    }
    if (omr.right + omr.wrong + omr.skip !== 100) {
        return 'Invalid';
    }
    let total = omr.right*1 + omr.skip*0;
    let score = total - omr.wrong*0.5;
    return Math.round(score);
}




function gonoVote(array) {
    if (!Array.isArray(array)) {
        return 'Invalid';
    }
    let ha = 0;
    let na = 0;
    for (let i = 0; i < array.length; i++) {
        if (array[i] === 'ha') {
            ha++;
        } else if (array[i] === 'na') {
            na++;
        }
    }
    if (ha > na) {
        return true;
    } else if (ha === na) {
        return 'equal';
    } else {
        return false;
    }
}



function analyzeText(text) {
    if (typeof text !== 'string' || text.trim() === '') {
        return 'Invalid';
    }
    let words = text.split(' ');
    let longwords = '';
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longwords.length) {
            longwords = words[i];
        }
    }
    let token = words.join('').length;
    const object = { longwords: longwords, token: token };
    return object;
}