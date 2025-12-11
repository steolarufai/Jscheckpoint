// ==========================================
// STRING MANIPULATION FUNCTIONS
// ==========================================

/**
 * Reverse a String
 * Takes a string and returns it reversed
 * @param {string} str - The string to reverse
 * @returns {string} The reversed string
 */
function reverseString(str) {
  return str.split('').reverse().join('');
}

/**
 * Count Characters
 * Counts the number of characters in a string (including spaces)
 * @param {string} str - The string to count
 * @returns {number} The number of characters
 */
function countCharacters(str) {
  return str.length;
}

/**
 * Capitalize Words
 * Capitalizes the first letter of each word in a sentence
 * @param {string} sentence - The sentence to process
 * @returns {string} The sentence with capitalized words
 */
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

// ==========================================
// ARRAY FUNCTIONS
// ==========================================

/**
 * Find Maximum Value
 * Returns the maximum value in an array of numbers
 * @param {number[]} arr - The array of numbers
 * @returns {number} The maximum value
 */
function findMax(arr) {
  if (arr.length === 0) return null;
  return Math.max(...arr);
}

/**
 * Find Minimum Value
 * Returns the minimum value in an array of numbers
 * @param {number[]} arr - The array of numbers
 * @returns {number} The minimum value
 */
function findMin(arr) {
  if (arr.length === 0) return null;
  return Math.min(...arr);
}

/**
 * Sum of Array
 * Calculates the sum of all elements in an array
 * @param {number[]} arr - The array of numbers
 * @returns {number} The sum of all elements
 */
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

/**
 * Filter Array
 * Filters out elements from an array based on a given condition
 * @param {*[]} arr - The array to filter
 * @param {function} condition - A function that returns true for elements to keep
 * @returns {*[]} A new array with filtered elements
 */
function filterArray(arr, condition) {
  return arr.filter(condition);
}

// ==========================================
// MATHEMATICAL FUNCTIONS
// ==========================================

/**
 * Factorial
 * Calculates the factorial of a given number
 * @param {number} n - The number to calculate factorial for
 * @returns {number} The factorial of n
 */
function factorial(n) {
  if (n < 0) return undefined;
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

/**
 * Prime Number Check
 * Checks if a number is prime or not
 * @param {number} num - The number to check
 * @returns {boolean} True if the number is prime, false otherwise
 */
function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
}

/**
 * Fibonacci Sequence
 * Generates the Fibonacci sequence up to a given number of terms
 * The Fibonacci sequence: 0, 1, 1, 2, 3, 5, 8, 13, 21...
 * @param {number} terms - The number of terms to generate
 * @returns {number[]} An array containing the Fibonacci sequence
 */
function fibonacciSequence(terms) {
  if (terms <= 0) return [];
  if (terms === 1) return [0];
  
  const sequence = [0, 1];
  for (let i = 2; i < terms; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}

// ==========================================
// EXAMPLE USAGE & TESTING
// ==========================================

console.log('=== STRING MANIPULATION FUNCTIONS ===');
console.log('Reverse "Hello World":', reverseString('Hello World'));
console.log('Count characters in "JavaScript":', countCharacters('JavaScript'));
console.log('Capitalize "hello world from javascript":', capitalizeWords('hello world from javascript'));

console.log('\n=== ARRAY FUNCTIONS ===');
const numbers = [10, 5, 45, 23, 8, 90, 2];
console.log('Array:', numbers);
console.log('Maximum:', findMax(numbers));
console.log('Minimum:', findMin(numbers));
console.log('Sum:', sumArray(numbers));
console.log('Filter numbers > 20:', filterArray(numbers, num => num > 20));

console.log('\n=== MATHEMATICAL FUNCTIONS ===');
console.log('Factorial of 5:', factorial(5));
console.log('Factorial of 0:', factorial(0));
console.log('Is 17 prime?', isPrime(17));
console.log('Is 20 prime?', isPrime(20));
console.log('Fibonacci sequence (10 terms):', fibonacciSequence(10));
console.log('Fibonacci sequence (15 terms):', fibonacciSequence(15));
