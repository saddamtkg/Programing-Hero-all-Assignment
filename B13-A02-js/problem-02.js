function validOtp(otp) {
    if (typeof otp !== 'string' || typeof otp === 'number' || typeof otp === 'array' || typeof otp === 'object' || typeof otp === 'null') {
        return 'Invalid';
    }
    if (otp.length !== 8 || !otp.startsWith('ph-')) {
        return false;
    }
    return true;
}
console.log(validOtp('ph-1234'));
console.log(validOtp('abc-12345'));
