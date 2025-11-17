// TODO: Create a multiline string using template literals 
const message = `
Welcome!
This is an example, TK is short.
`;

// TODO: Create a function that uses template literals for HTML generation
const makeCard = (title, desc) => `
  <div class="card">
    <h3>${title}</h3>
    <p>${desc}</p>
  </div>
`;

// TODO: Convert regular functions to arrow functions 
// TODO: Use arrow functions with array methods 
const items = ["apple", "banana", "cherry"];

const uppercased = items.map(item => item.toUpperCase());

const filtered = items.filter(item => item.startsWith("b"));

const totalLength = items.reduce((sum, item) => sum + item.length, 0);

console.log(message);
console.log(makeCard("Hello", "This is a card!"));
console.log(uppercased, filtered, totalLength);