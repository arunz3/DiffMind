// 1. Hardcoded secret (Security)
const API_KEY = "sk-1234567890abcdef1234567890abcdef";

// 2. Unsafe use of eval (Security)
function executeCode(input: string) {
  return eval(input);
}

// 3. Potential infinite loop & bad naming (Bug/Readability)
function doThings(x: number) {
  let i = 0;
  while (i < x) {
    console.log("Doing something...");
    // Add the increment statement to fix the infinite loop
    i++;
  }
}

// 4. Inefficient logic (Performance)
function findItem(list: any[], target: any) {
  for (let i = 0; i < list.length; i++) {
    for (let j = 0; j < list.length; j++) {
      if (list[i] === target) return list[i];
    }
  }
}

// 5. Missing types (Best Practice)
function greet(person: any) {
  return "Hello " + person.name.toUpperCase(); // Potential crash if person.name is null
}