# Glossary and FAQ

## Glossary

| Term                           | Meaning                                                                                                                       |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| **Unit test**                  | A small piece of code that checks one "unit" of your code, usually a single function, on its own.                             |
| **Test suite**                 | A group of related tests. In Jest, each `.test.js` file is a test suite.                                                      |
| **Test runner**                | The tool that finds your test files, runs them, and reports the results. Jest is a test runner.                               |
| **Assertion**                  | A statement that something should be true, like "the result should be `'Fizz'`." If it isn't true, the test fails.            |
| **Matcher**                    | The Jest method that does the actual comparison, like `.toBe()`, `.toEqual()`, or `.toThrow()`.                               |
| **`describe`**                 | Groups related tests together under a label. Usually one `describe` per function you're testing.                              |
| **`test` / `it`**              | Defines one individual test. They're the same thing, just two different names.                                                |
| **`expect`**                   | Starts an assertion. You pass it the value you want to check, then chain on a matcher.                                        |
| **Arrange, Act, Assert (AAA)** | A pattern for organizing a test: set up your data, run the code, check the result.                                            |
| **Dev dependency**             | A package you need only while developing, not when your app runs. Jest is one.                                                |
| **Regression**                 | A bug where something that _used to_ work stops working, usually because of a change somewhere else.                          |
| **Refactor**                   | Changing how code is written without changing what it does.                                                                   |
| **Code coverage**              | A report showing which lines of your code actually ran during your tests.                                                     |
| **Mocking**                    | Replacing a real piece of your app, like a database or API call, with a fake one during a test. That's a topic for Webinar 2. |

---

## FAQ

### Do my test files have to end in `.test.js`?

By default, Jest looks for files that end in `.test.js` or `.spec.js`, or any `.js` file inside a folder named `__tests__`. If you name your file `fizzBuzzTests.js`, Jest won't find it. This is configurable, but sticking with the convention is easiest.

### Where should test files go?

There are a few common approaches, and all of them are fine:

- **A separate tests folder:** `tests/fizzBuzz.test.js` (this is what we'll do)
- **Right next to the file being tested:** `fizzBuzz.js` and `fizzBuzz.test.js` side by side
- **A `__tests__` folder:** `__tests__/fizzBuzz.js`. Jest treats every `.js` file in a folder with this exact name as a test, so the `.test.js` ending is optional there. The downside is that you can end up with two files named `fizzBuzz.js`, and any helper file you put in that folder will also be run as a test.

### What's the difference between `test` and `it`?

Nothing. `it` is an alias for `test`. Some people prefer `it` because it reads like a sentence: _it should return "Fizz."_

### Why install Jest with `--save-dev`?

Your users never run your tests. Only you do. Saving Jest as a dev dependency keeps it out of your production build, so your app stays smaller. See `01-refreshers.md`, section 3.

### What's the difference between `toBe` and `toEqual`?

`toBe` checks that two things are **exactly the same value**. That works great for strings, numbers, and booleans:

```js
expect(fizzBuzz(3)).toBe("Fizz"); // passes
```

But arrays and objects are compared by _reference_. Two arrays with the same contents are still two different arrays in memory, so `toBe` fails:

```js
expect(["Fizz", "Buzz"]).toBe(["Fizz", "Buzz"]); // fails!
expect(["Fizz", "Buzz"]).toEqual(["Fizz", "Buzz"]); // passes
```

`toEqual` checks that the **contents** are the same.

**Rule of thumb:** `toBe` for simple values, `toEqual` for arrays and objects.

You may also see `toStrictEqual`. It's like `toEqual`, but pickier: it also fails on things like properties that are set to `undefined`.

### Why does `toThrow` need an extra arrow function?

During the live session, every assertion looks like this:

```js
expect(fizzBuzz(3)).toBe("Fizz");
```

So you might expect testing for an error to look like this:

```js
expect(fizzBuzz("15")).toThrow(TypeError); // ❌ doesn't work
```

But this fails, and the error message comes from _your_ function, not from Jest:

```
TypeError: Input must be a number
```

Here's why. JavaScript runs the code **inside** the parentheses first, before `expect` ever gets it. So `fizzBuzz("15")` runs, throws the error, and nothing catches it. The error crashes the test before `expect` or `toThrow` even start.

The fix is to wrap the call in an arrow function:

```js
expect(() => fizzBuzz("15")).toThrow(TypeError); // ✅ passes
```

Now the order of events is different:

1. `() => fizzBuzz("15")` only **creates** a function. Nothing runs yet.
2. `expect` receives that function, still not run.
3. `toThrow` calls the function itself, inside a safe `try/catch`. It catches the error and checks that it's a `TypeError`.

**Rule of thumb:** when you're testing that something **throws**, wrap it in `() =>`. For everything else, call the function directly.

### Can I use `import` and `export` instead of `require`?

Not easily, for now. Jest's support for ES modules (`import`/`export`) still needs extra setup. If you try it without that setup, your tests won't even start, and you'll see an error like one of these, depending on your Jest version:

```
Must use import to load ES Module
```

```
SyntaxError: Cannot use import statement outside a module
```

For this live session we'll use `require` and `module.exports`, which work with Jest out of the box. If you really want `import` in your own projects, the [Jest ECMAScript Modules guide](https://jestjs.io/docs/ecmascript-modules) explains the setup. Vitest, a Jest alternative, also supports `import` natively.

### How many tests should a function have?

Aim for **one test per possible outcome**. Look at the function's `if` statements and return values, and ask "what are all the different things this can do?" fizzBuzz has five outcomes: `"Fizz"`, `"Buzz"`, `"FizzBuzz"`, the number as a string, and a thrown error. So it gets five tests.

It's also worth testing **edge cases**, the unusual inputs: `0`, negative numbers, empty strings, and so on.

### Do I need to test every single function?

No. Focus on code that has **logic** in it: conditions, calculations, transformations, anything that could be wrong in an interesting way. Testing a function that only does `return "WAHOO!"` is fine for practice, but in a real project it's not where your effort pays off.

### Is 100% code coverage the goal?

Not really. Coverage tells you which lines **ran** during your tests, not whether your tests **checked the right thing**. You could have 100% coverage and still have bugs. Use coverage to find code you forgot to test, not as a score to chase.

### Can I run just one test file, or just one test?

Yes:

```
npm test -- fizzBuzz
```

This runs only test files whose name matches `fizzBuzz`. The extra `--` passes the argument from npm through to Jest.

To focus on a single test while you work on it, add `.only`. To temporarily skip one, add `.skip`:

```js
it.only("Should return 'Fizz'...", () => {
  /* ... */
});
it.skip("Should return 'Buzz'...", () => {
  /* ... */
});
```

Just remember to remove them when you're done!

### Do I have to rerun `npm test` every time I make a change?

No, Jest has a watch mode that reruns your tests every time you save a file:

```
npm test -- --watchAll
```

Press `q` to quit. You may also see `--watch` in tutorials. That version only reruns tests related to files that changed, but it needs your project to be a git repository. `--watchAll` works anywhere.

### How do I test code that talks to a database or an API?

That's **mocking**: swapping the real database or API for a fake one during the test, so your test stays fast and isolated.

### Can I use Jest for front-end code, like React?

Yes! Jest works for front-end code too, usually alongside a library called React Testing Library.

---

## Useful links

- [Jest: Getting Started](https://jestjs.io/docs/getting-started)
- [Jest: Using Matchers](https://jestjs.io/docs/using-matchers), a friendly tour of the most common matchers
- [Jest: `expect` reference](https://jestjs.io/docs/expect), the full list of matchers
