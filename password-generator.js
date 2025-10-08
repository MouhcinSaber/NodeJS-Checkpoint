const generator = require('generate-password');

const password = generator.generate({
    length: 20,
    numbers: true,
    symbols: true,
    uppercase: true,
    excludeSimilarCharacters: true,
    strict: true,
});

console.log(password);