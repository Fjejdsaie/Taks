// task 7.7.1 ----------------------

function printInfo() {
  console.log(`Name: ${this.name}
  Age: ${this.age}`);
};

const person = {
  name: "Rauf",
  age: "23"
};

printInfo.call(person);


// task 7.7.2 ----------------------

function calculate(a, b, operator) {
  if (operator === "+"){
    return a + b;
  } else if (operator === "-") {
    return a - b;
  } 
};

const obj = {
  a: 3,
  b: 4,
  operator: "+"
};
  
  const arr =[2, 3, "+"]

  console.log(calculate.apply(obj, arr));

  
// task 7.7.3 ----------------------

// task 7.7.4 ----------------------

// task 7.7.5 ----------------------