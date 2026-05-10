// Task 1: Create a multi-dimensional array
let library = [
    ["Harry Potter", "The Hobbit", "Frozen"],
    ["Avengers", "Inception", "Coco"],
    ["Titanic", "Interstellar", "Moana"]
];


// Task 2: Access and log all elements using bracket notation with numbers
console.log("access all logs of library");
console.log(library[0][0]);
console.log(library[0][1]);
console.log(library[0][2]);

console.log(library[1][0]);
console.log(library[1][1]);
console.log(library[1][2]);

console.log(library[2][0]);
console.log(library[2][1]);
console.log(library[2][2]);


// Task 3: Access and log all elements using variables
let row, item;

row = 0;
item = 0;

console.log(library[row][item]);

row = 0;
item = 1;
console.log(`Access using variables row and item}`);
console.log(`library ${row} ${item}`, library[row][item]);

row = 0;
item = 2;
console.log(`library ${row} ${item}`, library[row][item]);

row = 1;
item = 0;
console.log(`library ${row} ${item}`, library[row][item]);

row = 1;
item = 1;
console.log(`library ${row} ${item}`, library[row][item]);

row = 1;
item = 2;
console.log(`library${row} ${item}`,  library[row][item]);

row = 2;
item = 0;
console.log(`library${row} ${item}`, library[row][item]);

row = 2;
item = 1;
console.log(`library${row} ${item}`,library[row][item]);

row = 2;
item = 2;
console.log(`library${row} ${item}`, library[row][item]);


// Task 4: Loop through all items on the second shelf
for (let i = 0; i < library[1].length; i++) {
    console.log(`library${row} ${item}`,  library[1][i]);
}