function isPrime(num) {
    if (num < 2) return false;

    const squareRoot = Math.sqrt(num);
    
    for (let i = 2; i <= squareRoot; i++) {
        if (num % i == 0) return false;
    }

    return true;
};

module.exports = {
    isPrime
};