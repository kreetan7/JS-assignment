function greet(fname){
 console.log("hello", fname);
}

 greet("Kreetan");
 greet("Sau");
 greet("bau");

function EvenOdd(num) {
    if (num % 2 === 0) {
        console.log("The number " + num + " is Even.");
    } else {
        console.log("The number " + num + " is Odd.");
    }
}

console.log(EvenOdd(1));


function Square(num) {
    console.log("Calculating the square of:", num);
    let result = num * num;
    console.log("Result:", result);
    return result;
}

function Square(num) {
    console.log("Calculating the square of:", num);
    let result = num * num;
    console.log("Result:", result);
    return result;
}

console.log(Square(2));



function celToFah(celsius) {
    let fahrenheit = (celsius * 9 / 5) + 32;
    return fahrenheit;
}

console.log(celToFah("2"));



function largestOfThree(a, b, c) {
    console.log("Largest OF", a, b, c );

    let largest = a;

    if (b > largest) {
        largest = b;
    
    }

    if (c > largest) {
        largest = c;
     
    }

    console.log("The largest number is:", largest);
    return largest;
}

largestOfThree(12, 52, 8);


function sumOfNaturalNumber(n) {
    console.log("Finding the sum of first", n);

    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i; 
    }

    console.log("The total sum of first", n, "natural numbers is:", sum);
    return sum;
}
 sumOfNaturalNumber(2000000)


 //Arrow Function

 const greet = (fname) => {
    console.log("Hello", fname);
};

greet("Kreetan");


const evenOdd = (num) => {
    if (num % 2 === 0) {
        console.log("The number", num, "is Even.");
    } else {
        console.log("The number", num, "is Odd.");
    }
};

evenOdd(55);

const square = (num) => {
    let result = num * num;
    console.log(result);
    return result;
};

square(9);


const celToFah = (celsius) => {
    let fahrenheit = (celsius * 9 / 5) + 32;
    console.log(fahrenheit);
    return fahrenheit;
};


celToFah(3);

const largestOfThree = (a, b, c) => {
    let largest = a;
    if (b > largest) largest = b;
    if (c > largest) largest = c;
    console.log(largest);
    return largest;
};

largestOfThree(10, 54, 2);

const sumOfNaturalNumber = (n) => {
    let sum = (n * (n + 1)) / 2;
    console.log(sum);
    return sum;
};

sumOfNaturalNumber(1);
sumOfNaturalNumber(20);
