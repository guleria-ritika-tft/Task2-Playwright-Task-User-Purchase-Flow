'use strict';

// 1. Create function to Check Palindrome
const isPalindrome = function (name) {
  const isReveresed = name.split('').reverse().join('');
  const ans = isReveresed === name ? true : false;
  return ans;
};

console.log(isPalindrome('nitin'));
console.log(isPalindrome('ritika'));

// 2. Create function to Find Largest Number in Array
const maxElement = function (arr) {
  let max = arr[0];
  if (arr.length === 0) return 'Empty Array';

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] >= max) {
      max = arr[i];
    }
  }
  return max;
};

const arr = [1, 2, 3, 4, 5, 7, 10, 12, 24, 56, 9];
const max = maxElement(arr);
console.log(max);

// 3. Create function to Count Vowels
let count = 0;

const countVowels = function (arr) {
  for (let i = 0; i < arr.length; i++) {
    if (
      arr[i] === 'a' ||
      arr[i] === 'e' ||
      arr[i] === 'i' ||
      arr[i] === 'o' ||
      arr[i] === 'u'
    ) {
      count++;
    }
  }
  return count;
};

const arr1 = ['a', 'e', 'i', 'o', 'u', 's', 'k', 'l'];
const ans = countVowels(arr1);
console.log(ans);

// optimised of 3rd one
const countVow = arr => {
  let count = 0;
  const vowels = ['a', 'e', 'i', 'o', 'u'];
  for (const ele of arr) {
    if (vowels.includes(ele)) count++;
  }
  return count;
};

console.log(countVow(['a', 'e', 'i', 'o', 'u', 's', 'k', 'l']));

// 4. Remove Duplicates from Array - using sets
const numbers = [1, 1, 2, 2, 3, 4, 5, 3];
const result = [...new Set(numbers)];
console.log(result);

//5. Retry API Call
async function fetchWithRetry(url, retries = 3, delay = 1000) {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error('API failed');
    }
    const data = await res.json();
    return data;
  } catch (e) {
    if (retries === 0) {
      throw e;
    }
    console.log(`Retrying.... attempts left: ${retries}`);
    await new Promise(res => setTimeout(res, delay)); // // Wait before retrying. If we retry instantly → server may still fail.So we give the server time to recover.This is called backoff strategy.To create a delay (sleep) in async functions.We combine Promise + setTimeout so await can pause execution.“When an API fails, we don’t retry immediately because the failure may be temporary like server overload or network issues. Retrying instantly can increase server load and worsen the problem. So we introduce a delay before retrying, called a backoff strategy. In production systems we usually use exponential backoff where the delay increases after each retry.”
    return fetchWithRetry(url, retries - 1, delay);
  }
}

// We use .then() because async functions return a Promise. Outside of an async function we cannot use await, so we use .then() to access the resolved value and .catch() to handle errors.”
// fetchWithRetry('/api/user')
//   .then(data => console.log(data))
//   .catch(err => console.error(err));

async function main() {
  try {
    const data = await fetchWithRetry('/api/user');
    console.log(data);
  } catch (err) {
    console.error(err);
  }
}
main();

// 6. Run Tasks in Parallel with Limit- Concurrency limit / Promise pool
async function runWithLimit(tasks, limit) {
  const results = [];
  let nextIdx = 0;

  async function worker() {
    while (nextIdx < tasks.length) {
      const current = nextIdx++;
      results[current] = await tasks[current]();
    }
  }
  const workers = Array.from({ length: limit }, worker);
  await Promise.all(workers);
  return results;
}

const tasks = Array.from({ length: 6 }, (_, i) => {
  return () =>
    new Promise(resolve => {
      setTimeout(() => {
        console.log('Task done:', i);
        resolve(i);
      }, 1000);
    });
});

runWithLimit(tasks, 2).then(console.log);

// 7. Custom Promise.all
async function orderFood() {
  try {
    const responses = await Promise.all([
      fetch('/api1'),
      fetch('/api2'),
      fetch('/api3'),
    ]);

    const data = await Promise.all(responses.map(res => res.json()));
    console.log(`All order taken: ${data}`);
  } catch (e) {
    console.log('Order failed', e);
  }
}

// 10. Create class-object demo
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  information() {
    console.log(`Hi! I am ${this.name}, ${this.age} years old`);
  }
}

const person1 = new Person('Ritika', 26);
console.log(person1.name, person1.age);
person1.information();

// inheritance
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  study() {
    console.log(
      `Hi! My name is ${this.name}, ${this.age}, studying ${this.course} `,
    );
  }
}

const person2 = new Student('Riya', 26, 'CSE');
person2.study();

// 11) a) Create error handling demo
function divide(a, b) {
  try {
    if (b === 0) {
      throw new Error('Cannot divide by zero'); //manually created error
    }
    const res = a / b;
    console.log(`Result: ${res}`);
  } catch (e) {
    console.log(`Error: ${e.message}`);
  } finally {
    console.log('Task completed');
  }
}
divide(2, 1);
divide(2, 0);

// 11) b) using error handling in async/await
function fakeApi() {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject('API Failed'), 1000);
  });
}
async function getData() {
  try {
    const data = await fakeApi();
    const res = data.json();
    console.log(res);
  } catch (err) {
    console.log('Caught async error:', err);
  }
}
getData();
