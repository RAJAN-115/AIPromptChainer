let promptChain = [
  'Step 1: Generate a compelling character.',
  'Step 2: Place them in a unique fantasy world.',
  'Step 3: Give them a mysterious artifact.',
  'Step 4: Describe their first major obstacle.',
];
promptChain.shift();
console.log(promptChain);

testVesion = promptChain.slice(0, 2);
// console.log(testVesion)|
console.log(promptChain);

promptChain.splice(1, 1, 'NEW Step: Introduce a cunning rival');
console.log(promptChain);

const arr = ['a', 'b', 'c', 'd'];

newArr = arr.slice(0, 3);
console.log(newArr);

let num = [1, 2, 3, 4];
let firstPart = num.slice(0, 3);
console.log(firstPart);
let lastPart = num.slice(-1);
console.log(lastPart);
// const combined = [...firstPart , ...lastPart]
console.log([...lastPart, ...firstPart]);

let alpha = ['a', 'b', 'c', 'd'];
let bi = alpha.slice(0, 2);
console.log(bi);
let ai = alpha.slice(2, 4);
console.log(ai);
let x = ['x'];

const full = [...bi, ...x, ...ai];
console.log(full);
console.log(alpha);

let numbers = [100, 20, 3];

console.log(numbers.sort());

let practiceArray = [5, -10, 0, 25, -1];
console.log(practiceArray)
console.log(practiceArray.sort())
console.log(practiceArray.sort((a,b)=>a-b));



let pets = ['cat', 'dog'];
pets.unshift('hamster');
console.log(pets)


let pet = ['cat', 'dog'];
let wild = ['lion', 'tiger'];

let allAnimals = pet.concat(wild);
console.log(allAnimals)
