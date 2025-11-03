// task 7.7.1 ----------------------

function printInfo() {
  console.log(`Name: ${this.name}
  Age: ${this.age}`);
};

const person = {
  name: 'Кирилл',
  age: 23
};

printInfo.call(person);


// task 7.7.2 ----------------------

function calculate(a, b, operator) {
  if (operator === '+'){
    return a + b;
  } else if (operator === '-') {
    return a - b;
  } 
};

const obj = {
  a: 3,
  b: 4,
  operator: '+'
};
  
  const arr =[2, 3, '+']

  console.log(calculate.apply(obj, arr));

  
// task 7.7.3 ----------------------

const users = [
  {name: 'Иван', age: 23},
  {name: 'Георгий', age: 16},
  {name: 'Кристина', age: 20},
  {name: 'Мария', age: 17},
  {name: 'Костя', age: 21}
];

const filteredUsers = users.filter(user => {
  return user.age >= 18;
});

const filteredUsersNames = filteredUsers.map(user => {
  return user.name;
});


// task 7.7.4 ----------------------

const person = {
  name: 'Кирилл',
  age: 23
};

function setFullName (name) {
  this.fullName = name;
};

const setPersonFullName = setFullName.bind(person);

setPersonFullName("Jhon Smith");


// task 7.7.5 ----------------------