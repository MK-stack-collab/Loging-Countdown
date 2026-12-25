//1
const name = "Ada";
let score = 70;

console.log(`${name} scored ${score += 5}`);

//2
let age =19;

if(age >=18) {
    console.log("Adult");
}else{
    console.log("Minor");
}

//3
const prices = [1200, 500, 3000, 750];
console.log(prices.length);
console.log(prices[0]);
console.log(prices[prices.length - 1]);
prices.push(900);
console.log(prices);

//4
const students= {
    name: "Michael",
    scores:[60,75,82],
    class:"SS2"
}

console.log(`${students.name}'s score is ${students.scores[1]}`);

//5
const grid = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
];

console.log(grid[1][2]);
console.log(grid[2][0]);

//6
const products = [
    {
    name : "Rice",
    price: 5000,
    },
    {
        name: "Beans",
        price: 3000,
    }
]
products[0].price = 5500
console.log(products[1].name);
console.log(products[0])

//7
function add (a,b) {
    return a+b;
}

console.log(add(5,10));

//8
const add = function(a,b) {
    return a+b;
};

console.log(add(5,10),add(20,30),add(100,200));


//9
const isAdult = (age) => age >= 18 ? true : false;

console.log(isAdult(17));
console.log(isAdult(20));

//10
function describe(students) {
    return `${students.name} is in ${students.class} and scored ${students.scores[0]}`;
}
console.log(describe(students));


//11
const isEven = (num) => num % 2 === 0
console.log(isEven(5));


//12
const capitalize  = (word="unknown") => word[0].toUpperCase()+word.slice(1)
console.log(capitalize());
console.log(capitalize("hello "+"i'm "+"michael"));


//13
const maxOfThree = (a,b,c) => {
let biggest = a;
if(b>biggest) biggest = b;
if(c>biggest) biggest = c;
return biggest;
}
console.log(maxOfThree(7,7,3));


//14
function sum  (numbers) {
    let total = 0;
    for (let i =0; i<numbers.length; i++) {   
        total +=numbers[i]
    }


    return total;
}

console.log(sum([2,4]));


//15
function average(numbers){
            return sum (numbers)/numbers.length 
         }

    console.log(average([2,4]));


    //16
const inRange = (n ,low, high) => {
    if(n>=low && n<=high){
        return true;
    }

    else {
        return false
    }
}
console.log(inRange(5,1,10))
console.log(inRange(15,1,10))
console.log(inRange(10,1,10))
console.log(inRange(0,1,10))



//17
const formatNaira = (amount) =>{
   return "₦" + amount.toLocaleString("en-NG")
}

console.log(formatNaira(5000))
console.log(formatNaira(1250000))
console.log(formatNaira(750))


//18
const receiptLine = (item,price) => {
    return item +  " - " + formatNaira(price)
}   

console.log(receiptLine("Rice", 5000))
console.log(receiptLine("Beans", 3500))



//19
function sum  (numbers) {
    let total = 0;
    for (let i =0; i<numbers.length; i++) {   
        total +=numbers[i]
    }


    return total;
}


//20
const receiptTotal = (prices) => {
    return  "Total: " + formatNaira(sum(prices))
}

console.log(receiptTotal([5000,3500,1000]))
console.log(receiptTotal([750]))
console.log(receiptTotal([]))

console.log("manage the whole code")
