'use strict';

const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');

// NEW COUNTRIES API URL (use instead of the URL shown in videos):
// https://restcountries.com/v2/name/portugal

// NEW REVERSE GEOCODING API URL (use instead of the URL shown in videos):
// https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}

///////////////////////////////////////
// 1. Creating your own Promise (basic). But in real projects we rarely create Promises manually.
function fetchUser() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true;

      if (success) {
        resolve({ name: 'Ritika', age: 23 });
      } else {
        reject('API failed');
      }
    }, 2000);
  });
}

fetchUser()
  .then(data => console.log(data))
  .catch(err => console.log(err));

// Example 2 — Real modern Promise (using fetch)

fetch('https://api.github.com/users/octocat')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(err => console.log('Error:', err));

// Example 3: Using async/await

async function getUser() {
  try {
    const res = await fetch('https://api.github.com/users/octocat');
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.log('Error:', err);
  }
}
getUser();

// Example 3 — Promise with timeout (VERY interview favourite)
function timeout(ms) {
  return new Promise((_, reject) =>
    setTimeout(() => reject('Request timeout'), ms),
  );
}

async function getData() {
  try {
    const result = await Promise.race([
      fetch('https://api.github.com/users/octocat'),
      timeout(3000),
    ]);

    console.log('Success:', result);
  } catch (err) {
    console.log('Failed:', err);
  }
}

getData();

// “I prefer async/await when I have multiple dependent async operations because it improves readability and error handling using try/catch.”
// The await keyword pauses the execution of the current async function until the Promise settles (resolves or rejects). It does not block the main JavaScript thread. The rest of the application can continue running.

// Promise.all
// Waits for all promises to fulfill and returns all results.
// If any promise rejects → it fails immediately (fail-fast).

// Promise.allSettled
// Waits for all promises to finish (fulfilled or rejected) and returns the status of each.

// Promise.race
// Returns the first promise that settles (fulfilled OR rejected).

// Promise.any
// Returns the first fulfilled promise and ignores rejections.
// Rejects only if all promises fail.

// async function user() {
//   try {
//     const res = await fetch('https');
//     const data = await res.json();
//     console.log(data);
//   } catch (e) {
//     console.log(`Error: ${e}`);
//   }
// }

// function timeout(ms) {
//   console.log('Started');
//   return new Promise((_, reject) =>
//     setTimeout(() => {
//       console.log('Task done');
//       reject('Request timeout');
//     }, ms),
//   );
// }

// async function getData() {
//   try {
//     console.log('Executing api');
//     const res = await Promise.all([
//       fetch('url'),
//       fetch('url'),
//       fetch('url'),
//       timeout(3000),
//     ]);
//     console.log(`success : ${res}`);
//   } catch (e) {
//     console.log(`Failed: ${e}`);
//   }
// }

// async function orderFood() {
//   const order1 = fetch("/pizza");
//   const order2 = fetch("/burger");
//   const order3 = fetch("/fries");

//   await Promise.all([order1, order2, order3]);

//   console.log("All food arrived!");
// }

// orderFood();
