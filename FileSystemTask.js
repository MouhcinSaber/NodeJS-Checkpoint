var fs = require("fs");

// Async read
fs.writeFile("welcome.txt", "<h1>Hello Node!!!</h1>", function (err) {
    if (err) {
        return console.error(err);
    }
    console.log("Data written successfully!");
});

fs.readFile("hello.txt", function (err, data) {
    if (err) {
        return console.error(err);
    }
    console.log("Asynchronous read: " + data.toString());
});
