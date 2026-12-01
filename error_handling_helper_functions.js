// TODO: Create a function that validates user input
function validateUserInput(name, age) {
  try {
    if (typeof name !== "string" || name.trim() === "") {
      throw new Error("Name must not be empty and must be a string");
    }
    if (typeof age !== "number" || age % 1 !== 0) {
      throw new TypeError("Age must be a whole number");
    }
    if (age < 0 || age > 120) {
      throw new RangeError("Age must be between 0 and 120");
    }
    return "Valid input: " + name + " is " + age + " years old";
  } catch (error) {
    return "Validation failed: " + error.name + " - " + error.message;
  } finally {
    console.log("validateUserInput finished running");
  }
}

// TODO: Create a function that demonstrates multiple error types
function demonstrateMultipleErrorTypes(type) {
  try {
    if (type === "type") {
      throw new TypeError("This is a TypeError: wrong data type used");
    } else if (type === "range") {
      throw new RangeError("This is a RangeError: number is out of range");
    } else if (type === "reference") {
      throw new ReferenceError("This is a ReferenceError: variable does not exist");
    } else if (type === "syntax") {
      throw new SyntaxError("This is a SyntaxError: invalid code syntax");
    } else {
      throw new Error("This is a generic Error: something went wrong");
    }
  } catch (error) {
    console.log("Caught " + error.name + ": " + error.message);
  } finally {
    console.log("demonstrateMultipleErrorTypes finished for: " + type);
  }
}

// TODO: Create a collection of helper functions for string manipulation
function capitalize(str) {
  if (typeof str !== "string" || str.length === 0) {
    return "Please enter a valid string";
  }
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function reverseString(str) {
  if (typeof str !== "string") {
    return "Please enter a valid string";
  }
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

function countVowels(str) {
  if (typeof str !== "string") {
    return "Please enter a valid string";
  }
  let count = 0;
  let vowels = "aeiouAEIOU";
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }
  return count;
}

function isPalindrome(str) {
  if (typeof str !== "string") {
    return "Please enter a valid string";
  }
  let cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleanStr === reverseString(cleanStr);
}

// TODO: Create helper functions for array operations
function sumArray(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}

function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

function findMin(arr) {
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

function removeDuplicates(arr) {
  let unique = [];
  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }
  return unique;
}

// Demonstrate code and console output
console.log("--- validateUserInput ---");
console.log(validateUserInput("Zara", 20));
console.log(validateUserInput("", 20));
console.log(validateUserInput("Zara", "twenty"));
console.log(validateUserInput("Zara", 200));

console.log("\n--- demonstrateMultipleErrorTypes ---");
demonstrateMultipleErrorTypes("type");
demonstrateMultipleErrorTypes("range");
demonstrateMultipleErrorTypes("reference");
demonstrateMultipleErrorTypes("syntax");
demonstrateMultipleErrorTypes("other");

console.log("\n--- String Helpers ---");
console.log(capitalize("zara"));
console.log(reverseString("hello"));
console.log(countVowels("hello world"));
console.log(isPalindrome("level"));
console.log(isPalindrome("hello"));

console.log("\n--- Array Helpers ---");
let numbers = [1, 2, 33, 45, 6, 44, 2, 33];
console.log("Original:", numbers);
console.log("Sum:", sumArray(numbers));
console.log("Max:", findMax(numbers));
console.log("Min:", findMin(numbers));
console.log("No Duplicates:", removeDuplicates(numbers));