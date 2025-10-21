// Задание 6.6.1 ---------------------------------
const wordCheck = prompt("Введите слово!");
let reverseWordCheck = '';

for (let i = wordCheck.length - 1; i >= 0; i -= 1) {
    reverseWordCheck += wordCheck[i];
};
 
if(wordCheck.toUpperCase() === reverseWordCheck.toUpperCase() ) {
  alert(`Слово ${wordCheck} является полиндромом`)
} else {
  alert(`Слово ${wordCheck} не является полиндромом`)
};

//задание 6.6.2
const arrr = [1, 2, 3, 1, 5, 4, 2, 3, 5, 'they', 'don\'t', 'know', 'that', 'we', 'know', 'that', 'they', 'know' ]; 

let change = new Set(arr);


console.log(Array.from(change));


// Задание 6.6.3 -----------------------------
const request = prompt("Введите число!");
const arr = [];

for(i = 0; i <= request; i += 1) {
  arr.push(i);
}

alert(arr);


//Задание 6.6.4
const symbols = ["x", "o", "x", "o", "x", "o", "x", "o", "x"]
const lines =[];
let index = 0;

for (i = 0; i < 3; i += 1) {
  lines[i] = [];
    for(j = 0; j < 3; j += 1){
      lines[i][j] = symbols[index];
      index += 1;
    }
}

let str = "";

for(i = 0; i < lines.length; i += 1) {
  for(j = 0; j < lines[i].length; j += 1) {
    str +=  `${lines[i][j]} `;   
  }
  str += "\n";
}

alert(str);


//Задание 6.6.5
const obj = {
  some: 'some',
  dom: 'text',
  arr: [1, 2, 3, 4, 5],
  tom: 'there'
};

const arrValues = [];

for ( let keys in obj) {
  if(Array.isArray(obj[keys])) {
    for (elem of obj[keys]) {
      arrValues.push(elem);
    }
  } else {
  arrValues.push(obj[keys]);
  } 
};