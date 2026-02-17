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
console.log(analyzeText('I am a little honest person'));
