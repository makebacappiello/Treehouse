// The function we'll test during the webinar.
// Don't worry about creating a project yet, we'll do that together.
// When we get to this step live, paste this into your own fizzBuzz.js file.

function fizzBuzz(num) {
  if (typeof num !== "number") {
    throw new TypeError("Input must be a number");
  }

  if (num % 3 === 0 && num % 5 === 0) {
    return "FizzBuzz";
  } else if (num % 3 === 0 && num % 5 !== 0) {
    return "Fizz";
  } else if (num % 5 === 0 && num % 3 !== 0) {
    return "Buzz";
  } else {
    return num.toString();
  }
}
