# Refreshers

The webinar moves quickly past a few JavaScript and npm topics. If any of these feel fuzzy, a few minutes here will help a lot.

---

## 1. Arrow functions passed as arguments

This is the most important one. Almost everything in Jest is a function that takes **another function** as an argument:

```js
describe("fizzBuzz", () => {
  it("Should return 'Fizz' if argument is divisible only by 3", () => {
    expect(fizzBuzz(3)).toBe("Fizz");
  });
});
```

Strip away the details, and it's just this:

```js
describe("a label", () => { /* code to run */ });
```

- The first argument is a string, `a label`, it's a label for humans.
- The second argument is an arrow function, `() => { /* code to run */ }`, the code Jest should run.

We're not *calling* that arrow function ourselves. We're handing it to Jest, and Jest calls it when it's ready. That's what a **callback** is.

Learn more on Treehouse: [Create Functions Using Arrow Syntax](https://teamtreehouse.com/library/javascript-functions/create-functions-using-arrow-syntax) · [Write a Callback as an Arrow Function](https://teamtreehouse.com/library/write-a-callback-as-an-arrow-function)

---

## 2. `module.exports` and `require`

Our function lives in one file and our tests live in another, so the test file needs a way to get the function. In Node, you **export** from one file and **require** in the other.

Exporting a single function:

```js
// fizzBuzz.js
function fizzBuzz(num) { /* ... */ }

module.exports = fizzBuzz;
```

```js
// tests/fizzBuzz.test.js
const fizzBuzz = require("../fizzBuzz");
```

Exporting more than one function, as an object:

```js
// fizzBuzz.js
module.exports = { fizzBuzz, exampleFunction };
```

```js
// tests/fizzBuzz.test.js
const { fizzBuzz, exampleFunction } = require("../fizzBuzz");
```

The curly braces in the `require` line are **destructuring**. They pull each function out of the exported object by name.

Also notice the `../` in the path. The test file is inside a `tests` folder, so it has to go up one folder to find `fizzBuzz.js`.

Learn more on Treehouse: [Practice Importing and Exporting Modules in Node.js](https://teamtreehouse.com/library/practice-importing-and-exporting-modules-in-nodejs)

---

## 3. `package.json`, scripts, and devDependencies

When we run `npm init -y`, npm creates a `package.json` file. Two parts of it matter today.

**Scripts** are shortcuts for terminal commands:

```json
"scripts": {
  "test": "jest"
}
```

With this, running `npm test` runs `jest`.

**dependencies vs. devDependencies:**

- `dependencies` are packages your app needs to *run*, like Express.
- `devDependencies` are packages only *you, the developer* need while building, like Jest. They aren't shipped with your production code.

```
npm install --save-dev jest
npm i -D jest
```

Those two commands do the same thing. `-D` is short for `--save-dev`.

Learn more on Treehouse: [npm Basics](https://teamtreehouse.com/library/npm-basics-2)

---

## 4. The modulo operator `%`

`%` gives you the **remainder** after dividing:

```js
10 % 3  // 1  (3 goes into 10 three times, with 1 left over)
9 % 3   // 0  (no remainder)
```

If the remainder is `0`, the first number is evenly divisible by the second. That's how fizzBuzz checks for multiples of 3 and 5.

---

## 5. `throw` and `TypeError`

`throw` stops a function immediately and raises an error:

```js
if (typeof num !== "number") {
  throw new TypeError("Input must be a number");
}
```

`TypeError` is one of JavaScript's built-in error types. It's used when a value is the wrong type, like a string where a number was expected. If nothing catches a thrown error, the program crashes. That detail matters later when we test for errors. See the `toThrow` question in `02-glossary-and-faq.md`.

---

## Bonus: Node.js in general

If you'd like a broader refresher on Node: [Node.js Basics](https://teamtreehouse.com/library/nodejs-basics-3)
