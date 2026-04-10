// FUNCTION REVERSE STRING

 // stores the reversed string

function reverseString(str) {

    let reversed = "";    

// start from last character
// append each character

    for (let i = str.length - 1; i >= 0; i--) { 
        reversed += str[i];                     
    }

 // send back the result

    return reversed;                           
}
// checking if it works

 //  olleh
console.log(reverseString("hello"));

 // dlrow
console.log(reverseString("world"));

// regnahC roloC        
console.log(reverseString("Color Changer"));


// COUNT CHARACTER IN A STRING

 // stores the character count
function countCharacters(str) {
    let count = 0;         

    // loop through each character
     // increment count for each character
    for (let i = 0; i < str.length; i++) { 
        count++;                   
    }

   // send back the total count
   return count;   

}  

console.log(countCharacters("hello"));          //  5
console.log(countCharacters("world"));          //  5
console.log(countCharacters("Color Changer"));  // 13


// FUNCTION CAPITALIZE 

function capitalizeWords(str) {
     // split sentence into words
    let words = str.split(" ");

// stores capitalized words
    let result = [];                        

    for (let i = 0; i < words.length; i++) {
        result.push(words[i][0].toUpperCase() + words[i].slice(1));  // capitalize first letter
    }

 // join words back into sentence
    return result.join(" ");               
}

console.log(capitalizeWords("hello world"));          //  Hello World
console.log(capitalizeWords("Color changer"));        //  Color changer
console.log(capitalizeWords("i love coding"));        //  I Love Coding


// MAXIMUM AND MINIMUM NUMBERS

function findMaximum(arr) {
     // assume first element is max
    let max = arr[0];  

       // loop through the rest
    for (let i = 1; i < arr.length; i++) { 

        // if current element is greater
        if (arr[i] > max) {       

             // update max
            max = arr[i];                  
        }
    }
  // send back the maximum
    return max;                            
}

function findMinimum(arr) {

      // assume first element is min
    let min = arr[0];         

        // loop through the rest
    for (let i = 1; i < arr.length; i++) { 

           // if current element is smaller
        if (arr[i] < min) { 

            // update min               
            min = arr[i];                   
        }
    }
   // send back the minimum
    return min;                             
}

const numbers = [3, 1, 7, 9, 2, 4, 6];

console.log(findMaximum(numbers));  //  9
console.log(findMinimum(numbers));  //  1


// SUM OF ARRAY

function sumArray(arr) {
     // stores the total 
    let sum = 0;                           

    // loop through each element
    for (let i = 0; i < arr.length; i++) { 

    // add each element to sum
        sum += arr[i];                    
    }

 // send back the total
    return sum;                             
}

const numbers = [3, 1, 7, 9, 2, 4, 6];

console.log(sumArray(numbers));  //  32


// FILTER ARRAY

function filterArray(arr, condition) {
     // stores filtered elements
    let result = [];

 // loop through each element
    for (let i = 0; i < arr.length; i++) { 

         // if element meets condition
        if (condition(arr[i])) { 
            
            // add to result
            result.push(arr[i]);       
        }
    }
  // send back filtered array
    return result;                         
}

// filter even numbers
console.log(filterArray([1, 2, 3, 4, 5, 6], function(n) { return n % 2 === 0; }));  //  [2, 4, 6]

// filter numbers greater than 4
console.log(filterArray([1, 2, 3, 4, 5, 6], function(n) { return n > 4; }));         //  [5, 6]

// filter odd numbers
console.log(filterArray([1, 2, 3, 4, 5, 6], function(n) { return n % 2 !== 0; }));  //   [1, 3, 5]


// FUNCTION FACTORIAL


function factorial(n) {
     // stores the factorial
    let result = 1;  

    // loop from 1 to n
    for (let i = 1; i <= n; i++) { 

    // multiply each number     
        result *= i;                   
    }

    // send back the factorial
    return result;                          
}

console.log(factorial(5));   //  120  (5 x 4 x 3 x 2 x 1)
console.log(factorial(4));   //  24   (4 x 3 x 2 x 1)
console.log(factorial(3));   //  6    (3 x 2 x 1)
console.log(factorial(0));   //  1    (0! is always 1)


// PRIME NUMBER CHECK

function isPrime(n) {
     // 0 and 1 are not prime
    if (n <= 1) return false;   

     // loop from 2 to n-1
    for (let i = 2; i < n; i++) {   
        
    // divisible  not prime 
        if (n % i === 0) return false;      
    }

   // no divisor found  prime
    return true;                           
}

console.log(isPrime(2));   //  true
console.log(isPrime(7));   //  true
console.log(isPrime(9));   //  false  (9 = 3 x 3)
console.log(isPrime(1));   //  false
console.log(isPrime(13));  //  true



// FUNCTION FIBONACCI

function fibonacci(n) {
      // first two terms are always 0 and 1
    let sequence = [0, 1];   

       // start from 3rd term
    for (let i = 2; i < n; i++) {  

        // sum of previous two
        sequence[i] = sequence[i - 1] + sequence[i - 2]; 
    }
    // send back the full sequence
    return sequence;                    
}

console.log(fibonacci(5));   //  [0, 1, 1, 2, 3]
console.log(fibonacci(8));   //  [0, 1, 1, 2, 3, 5, 8, 13]
console.log(fibonacci(10));  //  [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]

