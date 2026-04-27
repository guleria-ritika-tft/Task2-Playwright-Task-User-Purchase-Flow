'use strict';

// Selecting Elements
console.log(document.documentElement);
console.log(document.head);
console.log(document.body);
const header = document.querySelector('.header');
const allSections = document.querySelectorAll('.section'); //querySelectorAll is CSS method, so need # and .
console.log(allSections);
console.log(document.getElementById('section--1')); //getElementById is a DOM method so no need to use #
const allButtons = document.getElementsByTagName('button');
console.log(allButtons);
console.log(document.getElementsByClassName('btn'));

// CREATE AND INSERTING ELEMENTS
const message = document.createElement('div');
message.classList.add('cookie-message'); //add class to this msg, programmaticall built
// message.textContent ='We used cookie for improved functionlity and analytics';
message.innerHTML =
  'We used cookie for improved functionlity and analytics. <button class = "btn btn--close-cookie"> GOT IT! </button>';
// add this message to  DOM
header.prepend(message); //add message to top
header.append(message); //add messge to end, if prepend and append used both then only ppend will give response
// header.append(message.cloneNode(true)); //add to both top n bottom

// add to before and after header
// header.before(message);
// header.after(message);

//DELETE ELEMETNS
document
  .querySelector('.btn--close-cookie')
  .addEventListener('click', function () {
    message.remove(); //new way
    // message.parentElement.removeChild(message); //old way
  });

////////STYLES of CSS change them using js/////// eleemnt.style.backgroundColor = '+342" etc
message.style.backgroundColor = '#37383d';
message.style.width = '120%';
console.log(message.style.color);
console.log(message.style.backgroundColor); //gives output of inline function means that we define  not which are defined by browser
// use getComputedStyle if wanna know the properties define by browser
console.log(getComputedStyle(message).color);
console.log(getComputedStyle(message).height);

message.style.height =
  Number.parseFloat(getComputedStyle(message).height, 10) + 30 + 'px';
// document.documentElement.style.setProperty('--color-primary', 'organered');

// ATTRIBUTES
const logo = document.querySelector('.nav__logo');
console.log(logo.alt);
console.log(logo.src);
console.log(logo.getAttribute('src'));
console.log(logo.className);
console.log(logo.id);
logo.alt = 'Beautiful minimalist logo';
console.log(logo.alt);
// adding new property to it
// NON STANDARD
console.log(logo.designer); //undefined, define in HTML, to get it, use below method
console.log(logo.getAttribute('designer'));
logo.setAttribute('company', 'TFT');
const link = document.querySelector('.nav__link--btn');
console.log(link.href);
console.log(link.getAttribute('href'));

// classes
logo.classList.add('a', 'b'); //passing multiple classes by passing multiple names
logo.classList.remove('a', 'b');
logo.classList.toggle('c');
logo.classList.contains('c');

// logo.className = 'riya'

console.log(
  '------------------------------SCROLL TOPIC-------------------------------------------------------',
);

const btnScrollTo = document.querySelector('.btn--scroll-to');
const section1 = document.querySelector('#section--1');

btnScrollTo.addEventListener('click', function (e) {
  const s1coords = section1.getBoundingClientRect();
  console.log(s1coords);
  console.log(e.target.getBoundingClientRect()); //e means event , happending on learn more, its corrdinate will be
  console.log('Current Scroll (X/Y) ', window.pageXOffset, window.pageYOffset);
  console.log(
    'height/width viewport',
    document.documentElement.clientHeight,
    document.documentElement.clientWidth,
  );

  // SCROLLING
  // window.scrollTo(s1coords.left, s1coords.top); //it will scroll from viewport top not from document or browser top or left, so it will always not give us the desired result we want to scrolling to section1 due to pisitioning issue

  //give always accurate move to section 1 from any position from window top and left to section 1
  // window.scrollTo(
  //   s1coords.left + window.pageXOffset,
  //   s1coords.top + window.pageYOffset,
  // );

  // adding behaviour
  // window.scrollTo({
  //   left: s1coords.left + window.pageXOffset,
  //   top: s1coords.top + window.pageYOffset,
  //   behavior: 'smooth',
  // });

  // modern way, just write section name where want to scroll, it will take care of coordinates by itself
  section1.scrollIntoView({ behavior: 'smooth' });
});

console.log(
  '-------------------------------Types of Events and Event Handlers---------------------------------------',
);
// Types of Events and Event Handlers

const h1 = document.querySelector('h1');
const alertH1 = function (e) {
  alert('YOU ARE READING H1');
};

//EventListener: as soon as the event occurs,it runs the attached callback function.
h1.addEventListener('mouseenter', alertH1); //when mouse hovers on h1, then alert willl get displayed
setTimeout(() => h1.removeEventListener('mouseenter', alertH1), 3000); //after 1st alert, it will be always removed, bcz we removed the event

console.log(
  '----------------------------------------------------------------------',
);
// Event Propagation: Bubbling and Capturing: This event not generated on target elemnt, event generated at the root of the document and it travels down in tree to the target element, from there capturing phase starts & this event pass through every single parent element not go to sibling element,reached target element, and event can be handled at target element. Then, this way goes up called bubbling
// Event travel down and up to the tree on all parent elements but not on sibling elements. This helps. events propagates from 1 place to another.
// Events can only be handled in target and bubbling phase, but we can set up event listeners in a way that they can be handled in capturing phase instead
// Not all types of events have capturing and bubbling phase. Some of them are created on target element only and we can only handle them there.

console.log(
  '----------------------Event Propagation in Practice------------------------------------',
);
// Event Propagation in Practice

// Bubbling- we will only click feature(target elemnt) but its parents will get affected in below example
// rgb(255,255,255)
const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1) + min);
const rgb = () =>
  `rgb(${randomInt(0, 255)}, ${randomInt(0, 255)}, ${randomInt(0, 255)})`;

document.querySelector('.nav__link').addEventListener('click', function (e) {
  this.style.backgroundColor = rgb();
  console.log('target element :link', e.target, e.currentTarget);
  console.log(e.currentTarget == this); //represents nav__link as current target where event hndled

  // Stop propagation to parents above, target elemetn it is
  // e.stopPropagation(); //event will not propaget to parent elements if we use it
});

document.querySelector('.nav__links').addEventListener('click', function (e) {
  this.style.backgroundColor = rgb();
  console.log('upper parent: container', e.target, e.currentTarget);
});
document.querySelector('.nav').addEventListener(
  'click',
  function (e) {
    this.style.backgroundColor = rgb();
    console.log('senior parent in tree: NAV', e.target, e.currentTarget);
  },
  false,
); // To set capturing events and not bubbling events, addd 3rd parameter to addEventListener as true, in practice looks same, but watch logs

//above, bubbling is happening, when parent clicking not children getting changed. But when target element hitting, all parents will get propagtes
// capturing phase we dont catch events, it not useful as bubbling phase
// To set capturing events and not bubbling events, addd 3rd parameter to addEventListener as true

console.log(
  '------------------------------Event Delegation: Implementing Page Navigation-------------------',
);
// Event Delegation: Implementing Page Navigation

// basic wrong this: bcz we use the same event handler callback function, it will creates as many times for all the components, repeatation, not a good thig,
// use EVENT DELEGATION, WHERE we put this event handler or listener function in common parent and event bubbles up and catch wherever required as everyone knows that it will be get generated on targte element only

// document.querySelectorAll('.nav_link').forEach(function (el) {
//   el.addEventListener('click', function (e) {
//     e.preventDefault();
//     const id = this.getAttribute('href');
//     console.log(id);
//     document.querySelector(id).scrollIntoView({ behavior: 'smooth' }); //where navigation  or scrolling happnes
//   });
// });

// Event delegation
document.querySelector('.nav__links').addEventListener('click', function (e) {
  e.preventDefault();

  // Matching strategy
  if (e.target.classList.contains('nav_link')) {
    const id = this.getAttribute('href');
    console.log(id);
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  }
});

console.log(
  '------------------------DOM TRAVERSING-----------------------------------',
);
// DOM TRAVERSING
// means traversing through DOMException, sometimes you need to select an element relative to  other element
// with h1 Element, will go sidewise, upwards, downwards

const hOne = document.querySelector('h1');
// GOING DOWNWARDS: child
console.log(hOne.querySelectorAll('.highlight'));
console.log(hOne.childNodes); //direct children of h1gives every single node ie children that xists
console.log(hOne.children); //direct children of h1 ie HTML ELEMENTS LIVE COLLECTION only not text etc of it
hOne.firstElementChild.style.color = 'white';
hOne.lastElementChild.style.color = 'orangered';

// GOING UPWARDS: parents
console.log(hOne.parentNode);
console.log(hOne.parentElement);
// hOne.closest('.header').style.backgroundColor = 'var(--gradient-secondary)'; //parent element which is not direct parent, no method how far away it is but the closest.
// hOne.closest('.h1').style.backgroundColor = 'var(--gradient-primary)';

// SIDEWISE : SIBLINGS IN JS, WE CAN ONLY SELECT DIRECT SIBLINGS ONLY IE PREVIOUS AND NEXT ONE
console.log(hOne.previousElementSibling);
console.log(hOne.nextElementSibling);
console.log(hOne.previousSibling); //for nodes
console.log(hOne.nextSibling); //for nodes

console.log(hOne.parentElement.children); // to get all siblings, go to parentelemtn and all childrem

[...hOne.parentElement.children].forEach(function (el) {
  if (el !== hOne) el.style.transform = 'scale(0.5)';
});

console.log(
  '--------------------------Lifecycle DOM Events-------------------------',
);
// all events occur during DOM lifecycle, page frist acces to user leave
// 1. DOMContentLoaded event: fired by document as soon as html is parsed and converted to DOM. This event doesn't wait images or other external resources to get loaded, so just JS and HTML need to be loaded.
document.addEventListener('DOMContentLoaded', function (e) {
  console.log('HTML PARSED AND DOM TREE BUILD', e);
});
// 2. LOAD EVENT: WHEN ALL IMAGES AND EXTERNAL RESOURCES LOADED
window.addEventListener('load', function (e) {
  console.log('Page fully loaded', e);
});
// 3. beforeunload event:  this event get created imeediatly when a user is abt to leave the page
window.addEventListener('beforeunload', function (e) {
  e.preventDefault();
  console.log('');
  e.returnValue = '';
});

///////////////////////////////////////
// Modal window

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');

const openModal = function () {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

for (let i = 0; i < btnsOpenModal.length; i++)
  btnsOpenModal[i].addEventListener('click', openModal);

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});
