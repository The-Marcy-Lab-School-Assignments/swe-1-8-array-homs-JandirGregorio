// find
const getUserById = (users, id) => { 
  return users.find(user => user.id === id);
};

// findIndex
const getIndexOfApple = (foods) => { 
  return foods.findIndex(food => food.name === 'apple');
};

// reduce
const getSquaredTotal = (numbers) => { 
  return numbers.reduce((sum, currentVal) => {
    return sum + currentVal * currentVal;
  }, 0);
};

// every
const hasOnlyEvenNumbers = (numbers) => { 
  if (numbers.length === 0) return false; 
  return numbers.every(num => num % 2 === 0);
};

// some
const anyGreaterThan10 = (numbers) => { 
  return numbers.some(number => number > 10);
};

// Use your judgement to decide which array method to use!
const roundAll = (numbers) => { 
  return numbers.map(number => Math.round(number));
};

const onlyStrings = (values) => { 
  return values.filter(value => typeof value === 'string');
};

const stringsToLength = (strings) => { 
  return strings.map(string => string.length);
};

const totalGreaterThanGiven = (numbers, num) => { 
  const sum = numbers.reduce((sum, currentVal) => sum + currentVal, 0);
  return sum > num;
};

const numberOfLongWords = (words) => { 
  return words.filter(word => word.length > 4).length;
};

const numberOfCharacters = (string) => { 
  const array = string.split('');
  return array.reduce((frequency, currentChar) => {
    if(frequency[currentChar]){
      frequency[currentChar]++;
    } else{
      frequency[currentChar] =1;
    }
    return frequency;
  }, {});
};

const removeJerkFromCompany = (people) => { 
  const index = people.findIndex(person => person.personality === 'jerk');
  people.splice(index, 1);

};

const chosenCoordinates = (coordinates, number) => { 
  return coordinates.find(([x, y]) => x + y === number)
};

// Sorting Functions
const sortWords = (words) => { 
  return [...words].sort();
};

const sortNumbers = (numbers) => { 
  return [...numbers].sort((a, b) => a - b);
};

const sortNumbersBetter = (numbers, isDescending) => { 
    return [...numbers].sort((a, b) => isDescending ? b - a : a - b);
};

const sortUsersByOrder = (users) => { 
  return [...users].sort((a, b) => a.order - b.order);
};

const sortUsersByName = (users) => { 
  return [...users].sort((a, b) => {
    const nameA = a.name.toUpperCase();
    const nameB = b.name.toUpperCase();
    if(nameA < nameB){
      return -1;
    } 
    if(nameA > nameB){
      return 1;
    }
    return 0;
  });
};

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
