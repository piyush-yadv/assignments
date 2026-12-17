const fruits = ["apple", "banana", "apple", "apple", "orange", "apple", "orange"];
const collectionOfFruits = {};

function doesFruitExist(collectionOfFruits, fruit) {
  for (const key in collectionOfFruits) {
    if (key === fruit) return true;
  }
  return false;
}

function incrementFruitCount(collectionOfFruits, fruit) {
  collectionOfFruits[fruit] += 1;
}

function addNewFruit(collectionOfFruits, fruit) {
  collectionOfFruits[fruit] = 1;
}


for (const fruit of fruits) {
  if (doesFruitExist(collectionOfFruits, fruit)) {
    incrementFruitCount(collectionOfFruits, fruit);
  }
  else addNewFruit(collectionOfFruits, fruit);
}

console.log(collectionOfFruits);