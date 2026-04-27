// AND OR && || work w boolean values
// TRUTH is: they can use ANY data type, return ANY type.

//Short circuiting in OR operator: OR operator short circuits if the first value is truty value, it will immediately return it. Else the last value if all are falsy/
console.log(3 || 'Riya');
console.log('' || 'Riya');
console.log(true || 0);
console.log(undefined || null);
console.log('' || undefined || null || 'Hi');

//Short circuiting in AND operator: AND operator short circuits if the first value is false value, it will immediately return it. ELSE: The last va;ue if all of them are truthy
console.log(0 && 'hey');
console.log(7 && 'hey'); //returns last element
console.log('hi' && 2 && null);

//  The Nullish Coalescing Operator (??)
// NULLISH: works on NULL and UNDEFINED ONLY. NOT 0 or ''

const numberOfguest = null;
let a;

const ans = numberOfguest ?? 20;
console.log(ans);

const ans2 = a ?? 10;
console.log(10);

// LOGICAL ASSIGNMENT OPERATORS - 1. OR ASSIGNMENT OPERATOR, 2. AND ASSIGNMENT OPERATOR

const rest1 = {
  name: 'Riya',
  numGuests: 6,
  // numGuests: null,
  // numGuests: 0 , // NULLISH ASSIGNMENT OPERATOR
};

const rest2 = {
  name: 'LALALA',
  owner: 'Parents',
};

// 1. OR ASSIGNMENT OPERATOR- assigns a value to a variable if that variable is currently falsy
// rest1.numGuests = rest1.numGuests || 10;
// rest2.numGuests = rest2.numGuests || 10;
rest1.numGuests ||= 10;
rest2.numGuests ||= 10;

//2. NULLISH ASSIGNMENT OPERATOR (null or undefined)
// rest1.numGuests ??= 10;
// rest2.numGuests ??= 10;

console.log(rest1);
console.log(rest2);

// 3. AND assignment operator
// rest1.owner = rest1.owner && '<Anonymous>'; //falsy value && '<Anonymous>'; //undefined
// rest2.owner = rest2.owner && '<Anonymous>'; //truty value && '<Anonymous>'; //replacement of value

rest1.owner &&= '<Anonymous>'; //not display even undefined b
rest2.owner &&= '<Anonymous>';

console.log(rest1);
console.log(rest2);
