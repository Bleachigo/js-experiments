'use strict';

// function whatThis() {
//   console.log('Here must  be this:', this);
// }
//
// whatThis();
//
// function makeUser() {
//   return {
//     name: 'Art',
//     ref: this,
//   };
// }
//
// let user = makeUser();
//
// console.log(user.ref.name);

// const calculator = {
//   read() {
//     this.a = +prompt('Enter value a', '');
//     this.b = +prompt('Enter value b', '');
//   },
//
//   sum() {
//     return this.a + this.b;
//   },
//
//   mul() {
//     return this.a * this.b;
//   },
// };
//
// calculator.read();
// console.log(calculator.sum());
// console.log(calculator.mul());

// const ladder = {
//   step: 0,
//
//   up() {
//     this.step++;
//     return this;
//   },
//
//   down() {
//     this.step--;
//     return this;
//   },
//
//   showStep() {
//     return this;
//   },
// };
//
// ladder.up().up().up();
// alert(ladder.step);

// let user = null;
// let userGuest = {};
//
// let userAdmin = {
//   admin() {
//     console.log('I am admin');
//   },
// };
//
// console.log(userGuest.admin?.());
// console.log(userAdmin.admin?.());
// delete userGuest?.name;
// delete user?.name;
// user?.name = 'John';

// let id = Symbol('id');
//
// let user = {
//   name: 'Joe',
//   age: 76,
//   [id]: 123,
// };
//
// for (let key in user) {
//   console.log(key);
// }
//
// console.log('Strait access:', user[id]);

// let str = 'Hello';
//
// str.test = 5;
//
// console.log(str.test);

// let billion = 1_000_000_000;
// let billion = 1e9;
// let mcs = 1e-6;
//
// console.log(billion);
// console.log(4.5e9);
// console.log(mcs);

// console.log(1 / (3).toString(2));
// console.log(0.1 + 0.2);
//
// let num = prompt('Enter a number', '');
//
// alert(isFinite(num));
// alert(Number.isFinite(num));
// alert(Number.isNaN(num));
// alert(isNaN(num));

// let fruits = ['Apple', 'Orange', 'Fruit'];
//
// console.log(fruits[-1]);
//
// console.log(fruits.at(-1));

// function camelize(str) {
//   return str
//     .split('-')
//     .map((word, index) => (index === 0 ? word : word[0].toUpperCase() + word.slice(1)))
//     .join('');
// }
//
// console.log(camelize('background-color'));
// console.log(camelize('life-style-image'));
// console.log(camelize('-webkit-transition'));

// function Calculator() {
//   this.methods = {
//     '-': (a, b) => a - b,
//     '+': (a, b) => a + b,
//   };
//
//   this.calculate = function (str) {
//     let split = str.split(' ');
//     let a = +split[0];
//     let op = split[1];
//     let b = +split[2];
//
//     if (!this.methods[op] || isNaN(a) || isNaN(b)) return NaN;
//
//     return this.methods[op](a, b);
//   };
//
//   this.addMethod = function (name, func) {
//     this.methods[name] = func;
//   };
// }
//
// let addCalc = new Calculator();
// console.log(addCalc.calculate('2 + 9'));
//
// let calc = new Calculator();
// calc.addMethod('**', (a, b) => a ** b);
// console.log(calc.calculate('2 ** 9'));

// let user1 = { name: 'Greg', age: 23 };
// let user2 = { name: 'Josh', age: 34 };
// let user3 = { name: 'Kelie', age: 22 };
//
// let users = [user1, user2, user3];
//
// let names = users.map((item) => item.name);
//
// console.log(names);

// let ivan = { name: 'Іван', surname: 'Іванко', id: 1 };
// let petro = { name: 'Петро', surname: 'Петренко', id: 2 };
// let mariya = { name: 'Марія', surname: 'Мрійко', id: 3 };
//
// let users = [ivan, petro, mariya];
//
// let usersMapped = users.map((user) => ({
//   fullName: `${user.name} ${user.surname}`,
//   id: user.id,
// }));
//
// console.table(usersMapped);

// let ivan = { name: 'Іван', age: 25 };
// let petro = { name: 'Петро', age: 30 };
// let mariya = { name: 'Марія', age: 28 };
//
// let arr = [petro, ivan, mariya];
// console.table(arr);
//
// function sortByAge(arr) {
//   arr.sort((a, b) => a.age - b.age);
// }
//
// sortByAge(arr);
// console.table(arr);

// let john = { name: 'John', age: 25 };
// let pete = { name: 'Pete', age: 30 };
// let mary = { name: 'Mary', age: 29 };
//
// let users = [john, pete, mary];
//
// // NOTE: this one is mine
// function getAverageAge(users) {
//   let totalAge = 0;
//
//   for (let user of users) {
//     totalAge += user.age;
//   }
//
//   return totalAge / users.length;
// }
//
// // NOTE: this one from the author
// function getAverageAge(users) {
//   return users.reduce((prev, user) => prev + user.age, 0) / users.length;
// }
//
// console.table(getAverageAge(users));

// let range = {
//   from: 1,
//   to: 5,
//
//   [Symbol.iterator]() {
//     this.current = this.from;
//     return this;
//   },
//
//   next() {
//     if (this.current <= this.to) {
//       return { done: false, value: this.current++ };
//     } else {
//       return { done: true };
//     }
//   },
// };
//
// for (let num of range) {
//   console.table(num);
// }
//
// let arr = Array.from(range, (item) => item + 100);
// console.log(arr);
// arr.push('Tottoro');
// console.log(arr);
// arr.push(47);
// console.log(arr);
//
// for (let num of arr) {
//   console.table(num);
// }

// let values = ['Hare', 'Krishna', 'Hare', 'Krishna', 'Krishna', 'Krishna', 'Hare', 'Hare', ':-O'];
//
// console.log(unique(values));
//
// function unique(arr) {
//   return Array.from(new Set(arr));
// }

// let arr = ['nap', 'teachers', 'cheaters', 'PAN', 'ear', 'era', 'hectares'];
//
// // function aclean(arr) {
// //   let map = new Map();
// //
// //   for (let word of arr) {
// //     let sorted = word.toLowerCase().split('').sort().join('');
// //     map.set(sorted, word);
// //   }
// //
// //   console.log(map);
// //   return Array.from(map.values());
// // }
//
// function aclean(arr) {
//   let obj = {};
//
//   for (let i = 0; i < arr.length; i++) {
//     let sorted = arr[i].toLowerCase().split('').sort().join('');
//     obj[sorted] = arr[i];
//   }
//
//   return Object.values(obj);
// }
//
// console.log(aclean(arr));

// export function cons() {
//   console.log('I am in the script.js though');
// }

// export let cache = new Map();
// // export let cache = new WeakMap(); // has no .size
//
// export function process(obj) {
//   if (!cache.has(obj)) {
//     let result = { computedFor: obj };
//
//     cache.set(obj, result);
//     return result;
//   }
//
//   // return cache.get(obj);
//   return cache;
// }

// let salaries = {
//   Mat: 100,
//   Joe: 250,
//   Kathie: 150,
// };
//
// // function sumSalaries(salaries) {
// //   let sum = 0;
// //
// //   for (let salary of Object.values(salaries)) {
// //     sum += salary;
// //   }
// //
// //   return sum;
// // }
//
// function sumSalaries(salaries) {
//   return Object.values(salaries).reduce((sum, salary) => sum + salary, 0);
// }
//
// console.log(sumSalaries(salaries));

// let user = {
//   name: 'Art',
//   surname: 'White',
//   age: 44,
//   ocupation: 'web-developer',
// };
//
// function propsCount(obj) {
//   return Object.keys(obj).length;
// }
//
// console.log(propsCount(user));

// console.log('separated by ""', 'Name Surname'.split(''));
// console.log('separated by ","', 'Name Surname'.split(','));
// console.log('separated by ", "', 'Name Surname'.split(', '));
// console.log('separated by " "', 'Name Surname'.split(' '));

// let options = {
//   size: {
//     width: 150,
//     height: 250,
//   },
//
//   items: ['item1', 'item2'],
//   extra: true,
// };
//
// // let {
// //   size: { width, height },
// //   items: [item1, item2],
// //   title = 'Default title',
// // } = options;
//
// function showMenu({
//   title = 'Untitled',
//   size: { width: w = 100, height: h = 200 } = {}, // NOTE: this and next line require
//   items: [item1, item2] = [], // NOTE: no nesting in params obj or additional fallbacks (like here)
// } = {}) {
//   console.log(`function: ${title}`);
//   console.log(`function ${w} ${h}`);
//   console.log(`function ${item1}`);
//   console.log(`function ${item2}`);
// }
//
// // console.log(title);
// // console.log(width, height);
// // console.log(item1);
// // console.log(item2);
//
// showMenu(options);
// showMenu();

// let user = {
//   name: 'Josh',
//   years: 30,
// };
//
// let { name, years: age, isAdmin = false } = user;
//
// console.log(name);
// console.log(age);
// console.log(isAdmin);

// let salaries = {
//   Joe: 200,
//   Greg: 200,
//   Tom: 450,
//   Susan: 300,
//   Mat: 600,
// };
//
// function topSalary(salaries) {
//   let maxName = null;
//   let maxSalary = 0;
//
//   for (let [name, salary] of Object.entries(salaries)) {
//     // if (!salaries) return null; // NOTE: We can ommit this "if" block since maxName initialized by null
//     if (maxSalary < salary) {
//       maxName = name;
//       maxSalary = salary;
//     }
//   }
//
//   return maxName;
// }
//
// console.log(topSalary(salaries));

// NOTE: Important thing about benchmark test
// function diffSubstract(date1, date2) {
//   return date2 - date1;
// }
//
// function diffGetTime(date1, date2) {
//   return date2.getTime() - date1.getTime();
// }
//
// function bench(func) {
//   let date1 = new Date(0);
//   let date2 = new Date();
//
//   let start = Date.now();
//   for (let i = 0; i < 100000; i++) {
//     func(date1, date2);
//   }
//
//   return Date.now() - start;
// }
//
// // console.log('Time diffSubstract ' + bench(diffSubstract) + 'ms');
// // console.log('Time diffGetTime ' + bench(diffGetTime) + 'ms');
//
// let time1 = 0;
// let time2 = 0;
//
// for (let i = 0; i < 10; i++) {
//   time1 += bench(diffSubstract);
//   time2 += bench(diffGetTime);
// }
//
// console.log('Total time for diffSubstract ' + time1);
// console.log('Total time for diffGetTime ' + time2);

// console.log(JSON.stringify(1));
// console.log(typeof JSON.stringify(1));
//
// console.log(JSON.stringify('1'));
// console.log(typeof JSON.stringify('1'));
//
// const arr = [1, 'one', 2, 'two'];
// console.log(JSON.stringify(arr));
// console.log(typeof JSON.stringify(arr));

// let user = {
//   func() {
//     console.log('say hi');
//   },
//
//   [Symbol('id')]: 123,
//
//   undermind: undefined,
// };
//
// console.log(JSON.stringify(user));
//
// const embededProps = {
//   ocupation: 'pupil',
//   name: {
//     firstName: 'Wish',
//     lastName: 'Swish',
//   },
// };
//
// console.log(JSON.stringify(embededProps));

// let room = {
//   number: 32,
// };
//
// let meetup = {
//   title: 'Meetup',
//   participants: [{ name: 'Ben' }, { name: 'Gail' }],
// };
//
// room.occupiedBy = meetup;
// meetup.place = room;
//
// console.log(JSON.stringify(meetup));
//
// let room = {
//   number: 23,
// };
//
// let meetup = {
//   title: 'Conference',
//   participants: [{ name: 'Bill' }, { name: 'Steeve' }],
//   place: room,
// };
//
// room.occupiedBy = meetup;
//
// console.log(JSON.stringify(meetup, ['title', 'participants', 'place', 'name', 'number']));
// console.log(meetup);

// let room = {
//   number: 23,
// };
//
// let meetup = {
//   title: 'Conference',
//   participants: [{ name: 'Bill' }, { name: 'Steeve' }],
//   themes: {
//     frontend: 'React',
//     backeng: 'Node.js',
//   },
//   place: room,
// };
//
// room.occupiedBy = meetup;
//
// console.log(
//   JSON.stringify(
//     meetup,
//     function replacer(key, value) {
//       console.log(`${key}: ${value}`);
//       return key === 'occupiedBy' ? undefined : value;
//     },
//     2,
//   ),
// );

// const user = {
//   name: 'Jim',
//   age: 23,
//   roles: {
//     isAdmin: false,
//     isEditor: false,
//   },
// };
//
// console.log(JSON.stringify(user, null, 2));

// const room = {
//   number: 23,
// };
//
// const meetup = {
//   title: 'Conference',
//   date: new Date(Date.UTC(2026, 9, 31)),
//   room,
// };
//
// console.log(JSON.stringify(meetup, null, 2));

// const room = {
//   number: 43,
//   toJSON() {
//     return this.number;
//   },
// };
//
// const meetup = {
//   title: 'Meetup',
//   room,
// };
//
// console.log(JSON.stringify(room));
// console.log(JSON.stringify(meetup, null, 2));

// let json = `{
//   'name': 'Will',
//   "surname": 'Smith',
// }`;
//
// console.log(JSON.parse(json));

// let str = '{"title":"Конференція","date":"2017-11-30T12:00:00.000Z"}';
//
// let meetup = JSON.parse(str, function (key, value) {
//   if (key === 'date') return new Date(value);
//
//   return value;
// });
//
// console.log(meetup.date);
// console.log(meetup.date.getDate());

// let schedule = `{
//   "meetups": [
//     {"title":"Конференція","date":"2017-11-30T12:00:00.000Z"},
//     {"title":"День народження","date":"2017-04-18T12:00:00.000Z"}
//   ]
// }`;
//
// schedule = JSON.parse(schedule, function (key, value) {
//   if (key === 'date') return new Date(value);
//
//   return value;
// });
//
// console.log(schedule.meetups[0].date.getDate());
// console.log(schedule.meetups[0].title);

// const user = {
//   name: 'Noah West',
//   age: 54,
// };
//
// let userJson = JSON.stringify(user, null, 2);
// console.log('From object to JSON', userJson);
//
// let userBackToObj = JSON.parse(userJson);
// console.log('From JSON to object', userBackToObj);

// const room = {
//   number: 23,
// };
//
// const meetup = {
//   title: 'Conference',
//   participants: [{ name: 'Josh' }, { name: 'Sqash' }],
//   palce: room,
// };
//
// room.occupiedBy = meetup;
// meetup.self = meetup;
//
// console.log(
//   JSON.stringify(meetup, function replacer(key, value) {
//     return key !== '' && value === meetup ? undefined : value;
//   }),
// );

// let company = {
//   sales: [
//     { name: 'John', salary: 1000 },
//     { name: 'Alice', salary: 1600 },
//   ],
//   development: {
//     sites: [
//       { name: 'Peter', salary: 2000 },
//       { name: 'Alex', salary: 1800 },
//     ],
//     internals: [{ name: 'Jack', salary: 1300 }],
//   },
// };
//
// const subdep = [{ name: 'Gin', salary: 400 }];
//
// function sumSalaries(department) {
//   if (Array.isArray(department)) {
//     return department.reduce((prev, current) => prev + current.salary, 0);
//   } else {
//     let sum = 0;
//     for (let subdep of Object.values(department)) {
//       sum += sumSalaries(subdep);
//     }
//     return sum;
//   }
// }
//
// console.log(sumSalaries(subdep));

// let list = { value: 1 };
// list.next = { value: 2 };
// list.next.next = { value: 3 };
// list.next.next.next = { value: 4 };
// list.next.next.next.next = null;
//
// console.log(JSON.stringify(list, null, 2));
//
// let secondList = list.next.next;
//
// console.log('Separate list on two parts', JSON.stringify(secondList, null, 2));
//
// list.next.next = null;
// console.log('and set null at the list.next.next', JSON.stringify(list, null, 2));
//
// list.next.next = secondList;
// console.log('now we join list and secondList', JSON.stringify(list, null, 2));
//
// list = { value: 'new item', next: list };
// console.log('updating a head of the list', JSON.stringify(list, null, 2));
//
// list.next = list.next.next;
// console.log('deleting value 1 by changing prev next', JSON.stringify(list, null, 2));

// function sumTo(n) {
//   return n === 1 ? n : n + sumTo(n - 1);
// }
//
// function sumTo(n) {
//   let sum = 0;
//   for (let i = 1; i <= n; i++) {
//     sum += i;
//   }
//   return sum;
// }
//
// console.log(sumTo(1));
// console.log(sumTo(2));
// console.log(sumTo(3));
// console.log(sumTo(4));
// console.log(sumTo(5));
// console.log(sumTo(100));

// function factorial(n) { // NOTE: my example
//   return n === 1 ? n : n * factorial(n - 1);
// }
//
// // NOTE: better example
// function factorial(n) {
//   return n <= 1 ? 1 : n * factorial(n - 1);
// }
//
// console.log(factorial(1));
// console.log(factorial(2));
// console.log(factorial(3));
// console.log(factorial(4));
// console.log(factorial(5));

// function showName() {
//   console.log(arguments.length);
//   console.log(arguments[0]);
//   console.log(arguments[1]);
// }
//
// showName('Vasya', 'Pupkin');
// showName('Zalupa');

// function makeCounter() {
//   let count = 0;
//
//   return function () {
//     return count++;
//   };
// }
//
// console.log(makeCounter());
//
// let counter = makeCounter();
// let counter1 = makeCounter();
// let counter2 = makeCounter();
//
// console.log(counter());
// console.log(counter());
// console.log(counter());
// console.log(counter());
//
// console.log(counter1());
// console.log(counter1());
// console.log(counter1());
// console.log(counter1());
//
// console.log(counter2());
// console.log(counter2());
// console.log(counter2());
// console.log(counter2());

// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
//
// function inBetween(a, b) {
//   return function (x) {
//     return x >= a && x <= b;
//   };
// }
//
// function inArray(arr) {
//   return function (x) {
//     return arr.includes(x);
//   };
// }
//
// console.log(arr.filter(inBetween(3, 6)));
// console.log(arr.filter(inArray([1, 2, 10])));

// const users = [
//   { name: 'Jack', age: 23, surname: 'Sullivan' },
//   { name: 'Greg', age: 48, surname: 'House' },
//   { name: 'Jackie', age: 74, surname: 'Chan' },
// ];
//
// function byField(fieldName) {
//   return (a, b) => (a[fieldName] > b[fieldName] ? 1 : -1);
// }
//
// console.log(users.sort(byField('age')));

// function makeArmy() {
//   let shooters = [];
//
//   for (let i = 0; i < 10; i++) {
//     let shooter = function () {
//       return console.log(i);
//     };
//
//     shooters.push(shooter);
//   }
//
//   return shooters;
// }
//
// console.log(makeArmy());
//
// let army = makeArmy();
//
// army[0]();
// army[1]();
// army[2]();
// army[3]();
// army[4]();
// army[5]();

// function slow(x) {
//   console.log(`Called with ${x}`);
//   return x;
// }
//
// function cachingDecorator(func) {
//   let cach = new Map();
//
//   return function (x) {
//     if (cach.has(x)) {
//       return cach.get(x);
//     }
//
//     let result = func(x);
//
//     cach.set(x, result);
//     return result;
//   };
// }
//
// slow = cachingDecorator(slow);
//
// console.log(slow(2));
// console.log('Again (from cache): ' + slow(2));
//
// console.log(slow(3));
// console.log('Again (from cache): ' + slow(3));

// let user = {
//   name: 'Art',
//   sayHi() {
//     console.log(`Hi, ${this.name}!`);
//   },
// };
//
// setTimeout(function () {
//   user.sayHi();
// }, 4000);
//
// user = {
//   sayHi() {
//     console.log('Something has changed');
//   },
// };

// const user = prompt('Login', '');
//
// if (user === 'Admin') {
//
//   let password = prompt('Enter password', '');
//
//   if (password === 'Master') {
//     alert('Welcome!');
//   } else if (password === null || password === '') {
//     alert('Canceled');
//   } else {
//     alert('Wrong password');
//   }
//
// } else if (user === null || user === '') {
//   alert('Canceled');
// } else {
//   alert("I don't know you");
// }

// let age = 12;
//
// let welcome;
//
// if (age < 18) {
//   welcome = function () {
//     console.log('Hey!');
//   };
// } else {
//   welcome = function () {
//     console.log('Greetings!');
//   };
// }
//
// welcome();

// const user = { name: 'Alex' };
//
// console.log(user.valueOf());
// console.log(user.toString());

// function readNumber() {
//   let num;
//
//   do {
//     num = prompt('Enter a number', 0);
//   } while (!isFinite(num));
//
//   if (num === null || num === '') return null;
//
//   return +num;
// }
//
// alert(readNumber());
//
// // alert(`${typeof readNumber()} ${readNumber()}`);

// function random(min, max) {
//   return min + Math.random() * (max - min);
// }
//
// console.log(random(1, 5));
// console.log(random(1, 5));
// console.log(random(1, 5));
// console.log(random(1, 5));
// console.log(random(1, 5));
// console.log(random(1, 5));
// console.log(random(1, 5));
// console.log(random(1, 5));
// console.log(random(1, 5));
// console.log(random(1, 5));

// let str = `Guests:
// * John
// * Josh
// * Sqash`;
// console.log(str);

// let str = 'Oops';
// str[0] = 'o';
// console.log(str);

// function sumInput() {
//   let arr = [];
//   let input;
//   let sum = 0;
//
//   while (true) {
//     input = prompt('Enter a number', 0);
//     if (!isFinite(input) || input === null || input === '') break;
//
//     arr.push(+input);
//     console.log(arr);
//   }
//
//   // for (let num in arr) { // NOTE: my mistake is "in" when it should be "of" for arrays
//     sum += num;
//   }
//
//   return sum;
// }
//
// console.log(sumInput());

// const room = {
//   number: 345,
// };
//
// const meetup = {
//   title: 'Conference',
//   participants: [{ name: 'James' }, { name: 'Gill' }],
//   place: room,
// };
//
// room.occupiedBy = meetup;
//
// JSON.stringify(meetup, function replacer(key, value) {
//   console.log(`key=${key}`, '| this is meetup:', this === meetup, '| this is room:', this === room);
//   return key === 'occupiedBy' ? undefined : value;
// });

// let room = {
//   number: 23,
//   toJSON() {
//     return this.number;
//   },
// };
//
// let meetup = {
//   title: 'Conference',
//   room,
// };
//
// // console.log(JSON.stringify(room));
// console.log(
//   JSON.stringify(
//     meetup,
//     function replacer(key, value) {
//       return value;
//     },
//     2,
//   ),
// );

// function pow(x, n) {
//   let result = 1;
//
//   for (let i = 0; i < n; i++) {
//     result *= x;
//   }
//
//   return result;
// }

// function powRec(x, n) {
//   if (n === 1) {
//     return x;
//   } else {
//     return x * powRec(x, n - 1);
//   }
// }

// function powRec(x, n) {
//   return n === 1 ? x : x * powRec(x, n - 1);
// }
//
// console.log(pow(2, 3));
//
// console.log(powRec(2, 4));

// function sumTo(n) {
//   let sum = 0;
//
//   for (let i = 0; i <= n; i++) {
//     sum += i;
//   }
//
//   return sum;
// }

// function sumTo(n) {
//   return n === 1 ? n : n + sumTo(n - 1);
// }

// function sumTo(n) {
//   return (n * (n + 1)) / 2;
// }
//
// console.log(sumTo(2));
// console.log(sumTo(5));
// console.log(sumTo(100));

// function factorial(n) {
//   return n === 1 ? n : n * factorial(n - 1);
// }
//
// console.log(factorial(5));

// function fib(n) {
//   return n <= 1 ? n : fib(n - 1) + fib(n - 2);
// }
//
// console.log(fib(32));

// function makeCounter() {
//   let count = 0;
//
//   return function () {
//     return count++;
//   };
// }
//
// let counter = [makeCounter(), makeCounter(), makeCounter(), makeCounter()];
//
// console.log(counter[0]());
// console.log(counter[0]());
// console.log(counter[0]());
// console.log(counter[2]());
// console.log(counter[2]());
// console.log(counter[2]());
// console.log(counter[2]());

// let arr = [1, 2, 3, 4, 5, 6, 7];
//
// function inBetween(a, b) {
//   return function (x) {
//     return x >= a && x <= b;
//   };
// }
//
// function inArray(arr) {
//   return function (x) {
//     return arr.includes(x);
//   };
// }
//
// console.log(arr.filter(inBetween(3, 6)));
// console.log(arr.filter(inArray([1, 2, 10])));

// function byField(fieldName) {
//   return (a, b) => {
//     return a[fieldName] > b[fieldName] ? 1 : -1;
//   };
// }
//
// let users = [
//   { name: 'Іван', age: 20, surname: 'Іванов' },
//   { name: 'Петро', age: 18, surname: 'Петров' },
//   { name: 'Енн', age: 19, surname: 'Гетевей' },
// ];
//
// // console.log(users.sort(byField('name')));
// // console.log(users.sort(byField('age')));
// console.log(users.sort(byField('surname')));

// function makeArmy() {
//   let shooters = [];
//
//   for (let i = 0; i < 10; i++) {
//     let shooter = function () {
//       console.log(i);
//     };
//
//     shooters.push(shooter);
//   }
//
//   return shooters;
// }
//
// let army = makeArmy();
//
// army[0]();
// army[1]();
// army[2]();
// army[3]();
// army[4]();

// function ask(question, ...handlers) {
//   let isYes = confirm(question);
//
//   for (let handler of handlers) {
//     if (handler.length === 0) {
//       if (isYes) handler();
//     } else {
//       handler(isYes);
//     }
//   }
// }
//
// ask(
//   'Question?',
//   () => alert('You say "yes"'),
//   (result) => alert(result),
// );

// function makeCounter() {
//   let count = 0;
//
//   function counter() {
//     return count++;
//   }
//
//   counter.set = (value) => (count = value);
//   counter.decrease = () => --count;
//
//   return counter;
// }
//
// let counterCounter = makeCounter();
//
// console.log(counterCounter());
// console.log(counterCounter());
// console.log(counterCounter());
// console.log(counterCounter.decrease());
// console.log(counterCounter.decrease());
// console.log(counterCounter.set(10));
// console.log(counterCounter.decrease());
// console.log(counterCounter.decrease());
// console.log(counterCounter.decrease());
// console.log(counterCounter.decrease());

// // function printNumbers(from, to) {
// //   let count = from;
// //
// //   let timerId = setInterval(() => {
// //     console.log(count);
// //     if (count >= to) clearInterval(timerId);
// //
// //     count++;
// //   }, 1000);
// // }
//
// // function printNumbers(from, to) {
// //   let count = from;
// //
// //   setTimeout(function run() {
// //     console.log(count);
// //     if (count < to) setTimeout(run, 1000);
// //
// //     count++;
// //   }, 1000);
// // }
//
// printNumbers(1, 5);

// function sayHi() {
//   console.log(this.name);
// }
//
// const user = { name: 'user' };
// const admin = { name: 'admin' };
//
// sayHi.call(user);
// sayHi.call(admin);

// let obj = {
//   slow(min, max) {
//     console.log(`Called with ${min}, ${max}`);
//     return min + max;
//   },
// };
//
// function cachingDecorator(func, hash) {
//   let cache = new Map();
//
//   return function () {
//     let key = hash(arguments);
//
//     if (cache.has(key)) {
//       return cache.get(key);
//     }
//
//     let result = func.apply(this, arguments);
//     cache.set(key, result);
//
//     return result;
//   };
// }
//
// function hash() {
//   return [].join.call(arguments);
// }
//
// obj.slow = cachingDecorator(obj.slow, hash);
//
// console.log(obj.slow(2, 3));

// function work(a, b) {
//   return a + b;
// }
//
// function spy(func) {
//   function wrapper(...args) {
//     wrapper.calls.push(args);
//     return func.apply(this, args);
//   }
//
//   wrapper.calls = [];
//   return wrapper;
// }
//
// const workCalls = spy(work);
//
// console.log(workCalls(1, 2));
// console.log(workCalls(2, 3));
// console.log(workCalls(3, 4));
// console.log(workCalls(4, 5));
//
// for (let args of workCalls.calls) {
//   console.log('call with: ' + args.join(', '));
// }

// function f(x) {
//   console.log(x);
// }
//
// function delay(f, ms) {
//   return function () {
//     setTimeout(() => f.apply(this, arguments), ms);
//   };
// }
//
// let f1000 = delay(console.log, 1000);
// let f2000 = delay(console.log, 2000);
// let f3000 = delay(console.log, 3000);
// let f4000 = delay(f, 4000);
//
// f1000('after 1000ms');
// f2000('after 2000ms');
// f3000('after 3000ms');
// f4000('from "f" 4000ms');

// function debounce(func, ms) {
//   let timeout;
//
//   return function () {
//     clearTimeout(timeout);
//     timeout = setTimeout(() => func.apply(this, arguments), ms);
//   };
// }
//
// let f = debounce(alert, 4000);
// f('a');
// setTimeout(() => f('b'), 200);
// setTimeout(() => f('c'), 500);

// let user = {
//   name: 'Jonah Jameson',
//   sayHi() {
//     console.log(`Hello ${this.name}!`);
//   },
// };
//
// setTimeout(user.sayHi(), 2000);

// function askPassword(ok, fail) {
//   let password = prompt('Enter password', '');
//
//   if (password === 'rockstar') {
//     return ok();
//   } else {
//     return fail();
//   }
// }
//
// const user = {
//   name: 'Ben',
//
//   loginOk() {
//     console.log(`${this.name} loged in`);
//   },
//
//   loginFail() {
//     console.log(`${this.name} made false attempt`);
//   },
// };
//
// askPassword(user.loginOk.bind(user), user.loginFail.bind(user));

// const user = {
//   name: 'Mike',
//   toString() {
//     return this.name;
//   },
// };
//
// // Object.defineProperty(user, 'name', {
// //   writable: false,
// // });
//
// // user.name = 'Bike';
// //
// // console.log(user.name);
//
// Object.defineProperty(user, 'toString', {
//   // enumerable: false,
// });
//
// for (let key in user) {
//   console.log(key);
// }
//
// console.log(Object.keys(user));

// console.log(JSON.stringify(Object.getOwnPropertyDescriptor(Math, 'PI'), null, 2));

// const user = {
//   name: 'Jake',
//   surname: 'Gillenhal',
//
//   get fullName() {
//     return `${this.name} ${this.surname}`;
//   },
//
//   set fullName(value) {
//     [this.name, this.surname] = value.split(' ');
//   },
// };
//
// console.log(JSON.stringify(Object.getOwnPropertyDescriptors(user), null, 2));
//
// user.fullName = 'test set';
//
// console.log(user.fullName);
// console.log(user.name);
// console.log(user.surname);
//
// console.log(JSON.stringify(Object.getOwnPropertyDescriptors(user), null, 2));
//
// const user1 = {
//   name: 'John',
//   surname: 'Whain',
// };
//
// Object.defineProperty(user1, 'fullName', {
//   get fullName() {
//     return `${this.name} ${this.surname}`;
//   },
//
//   set fullName(value) {
//     [this.name, this.surname] = value.split(' ');
//   },
// });
//
// console.log(JSON.stringify(Object.getOwnPropertyDescriptors(user1), null, 2));

// const user = {
//   get name() {
//     return this._name;
//   },
//
//   set name(value) {
//     if (value.length < 4) {
//       console.log('Name is too short, must be at least 4 characters');
//
//       return;
//     }
//
//     this._name = value;
//   },
// };
//
// user.name = 'Jimy';
// console.log(user.name);
//
// user.name = 'Jim';
// console.log(user.name);

// function User(name, birthday) {
//   this.name = name;
//   this.birthday = birthday;
//
//   Object.defineProperty(this, 'age', {
//     get() {
//       let todayYear = new Date().getFullYear();
//       return todayYear - this.birthday.getFullYear();
//     },
//   });
// }
//
// let user = new User('Ben', new Date(1996, 1, 3));
//
// console.log(user.birthday);
// console.log(user.age);

// let animal = {
//   eats: true,
//   walk() {
//     console.log('Animal walks');
//   },
// };
//
// let rabbit = {
//   jumps: true,
//   __proto__: animal,
// };
//
// console.log(rabbit.eats);
// console.log(rabbit);
// rabbit.walk();

// const user = {
//   name: 'John',
//   surname: 'Smith',
//
//   get fullName() {
//     return `${this.name} ${this.surname}`;
//   },
//
//   set fullName(value) {
//     [this.name, this.surname] = value.split(' ');
//   },
// };
//
// const admin = {
//   __proto__: user,
//   isAdmin: true,
// };
//
// console.log(admin.name);
// console.log(admin.surname);
// console.log(admin.fullName);
//
// admin.fullName = 'Paul Anderson';
//
// console.log('Admin', admin.fullName);
// console.log('User', user.fullName);
// console.log('Admin', admin.name);
// console.log('Admin', admin.surname);

// const animal = {
//   eats: true,
// };
//
// const rabbit = {
//   jumps: true,
//   __proto__: animal,
// };
//
// console.log(Object.keys(rabbit));
//
// for (let prop in rabbit) {
//   console.log(prop);
// }
//
// for (let prop in rabbit) {
//   let isOwn = rabbit.hasOwnProperty(prop);
//
//   if (isOwn) {
//     console.log(`It's own prop ${prop}`);
//   } else {
//     console.log(`It's inherited prop ${prop}`);
//   }
// }
//
// console.log(typeof rabbit.__proto__);

// const animal = {
//   eats: true,
// };
//
// function Rabbit(name) {
//   this.name = name;
// }
//
// Rabbit.prototype = animal;
//
// const rabbit = new Rabbit('White rabbit');
//
// console.log(rabbit.name);
// console.log(rabbit.eats);

// function Rabbit() {}
//
// Rabbit.prototype = {
//   jumps: true,
//   constructor: Rabbit,
// };
//
// const rabbit = new Rabbit();
//
// console.log(rabbit.constructor === Rabbit);

// Function.prototype.defer = function (ms) {
//   let f = this;
//
//   return function (...args) {
//     setTimeout(() => f.apply(this, args), ms);
//   };
// };
//
// function f(a, b) {
//   console.log(a + b);
// }
//
// f.defer(1000)(1, 2);

// const animal = {
//   eats: true,
// };
//
// const rabbit = Object.create(animal, {
//   jumps: {
//     value: true,
//   },
// });
//
// console.log('eats', rabbit.eats);
// console.log('jumps', rabbit.jumps);
//
// console.log(Object.getPrototypeOf(rabbit) === animal);
//
// Object.setPrototypeOf(rabbit, {});
// console.log(Object.getPrototypeOf(rabbit) === animal);
// console.log(Object.getPrototypeOf(rabbit));
//
// const cloneRabbit = Object.create(
//   Object.getPrototypeOf(animal),
//   Object.getOwnPropertyDescriptors(animal),
// );
//
// console.log(cloneRabbit.eats);
// console.log(cloneRabbit.jumps);
// console.log(rabbit === cloneRabbit);

// const dictionary = Object.create(null, {
//   toString: {
//     // enumerable: true,
//     value() {
//       return Object.keys(this).join();
//     },
//   },
// });
//
// // dictionary.toString = function () {
// //   return this.join(',');
// // };
//
// dictionary.apple = 'apple';
// dictionary.__proto__ = 'proto test';
//
// for (let key in dictionary) {
//   console.log(key);
// }
//
// console.log(dictionary.toString());
// console.log(JSON.stringify(Object.getOwnPropertyDescriptors(dictionary), null, 2));

// class User {
//   constructor(name) {
//     this.name = name;
//   }
//
//   sayHi() {
//     console.log('Hallo', this.name);
//   }
// }
//
// const user = new User('Doby');
//
// console.log(user.sayHi());
//
// // function User(name) {
// //   this.name = name;
// // }
// //
// // User.prototype.sayHi = function () {
// //   console.log('Hallo', this.name);
// // };
// //
// // const user = new User('Todd');
// //
// // console.log(user.sayHi());
//
// console.log(User.prototype);

// class User {
//   constructor(name) {
//     this.name = name;
//   }
//
//   get name() {
//     return this._name;
//   }
//
//   set name(value) {
//     if (value.length < 3) {
//       console.log('Name must contain at least 3 characters');
//       return;
//     }
//
//     this._name = value;
//   }
// }
//
// let user = new User(prompt('Enter name', ''));
// alert(user.name);

// class User {
//   constructor(dish) {
//     this.dish = dish;
//   }
//   name = 'Ziza';
//
//   sayHi() {
//     console.log('Howdy', this.name);
//   }
//
//   whatDish() {
//     console.log('Today', this.dish);
//   }
// }
//
// const user = new User('Omelete');
// console.log(user.name);
// console.log(user.dish);
// console.log(User.prototype.name);
// console.log(User.prototype.dish);
//
// User.prototype.dish = 'pasta';
// console.log(user.dish);
//
// user.dish = 'pasta';
// console.log(user.dish);
//
// user.name = 'Zuza';
// console.log(user.name);

// class Button {
//   constructor(value) {
//     this.value = value;
//   }
//
//   click = () => {
//     console.log(this.value);
//   };
// }
//
// const button = new Button('Yo');
//
// setTimeout(button.click, 3000);

// class Clock {
//   constructor({ template }) {
//     this.template = template;
//   }
//
//   render() {
//     let date = new Date();
//
//     let hours = date.getHours();
//     if (hours < 10) hours = '0' + hours;
//
//     let minutes = date.getMinutes();
//     if (minutes < 10) minutes = '0' + minutes;
//
//     let seconds = date.getSeconds();
//     if (seconds < 10) seconds = '0' + seconds;
//
//     let output = this.template.replace('h', hours).replace('m', minutes).replace('s', seconds);
//
//     console.log(output);
//   }
//
//   stop() {
//     clearInterval(this.timer);
//   }
//
//   start() {
//     this.render();
//     this.timer = setInterval(() => this.render(), 1000);
//   }
// }
//
// let clock = new Clock({ template: 'h:m:s' });
// clock.start();
// clock.stop();

// class Animal {
//   constructor(name) {
//     this.speed = 0;
//     this.name = name;
//   }
//
//   run(speed) {
//     this.speed = speed;
//     console.log(`${this.name} is running with speed ${this.speed}.`);
//   }
//
//   stop() {
//     this.speed = 0;
//     console.log(`${this.name} is stopped.`);
//   }
// }
//
// const animal = new Animal('My animal');
// animal.run(20);
// animal.stop();
//
// class Rabbit extends Animal {
//   hide() {
//     console.log(`${this.name} is hididng.`);
//   }
//
//   stop() {
//     super.stop();
//     this.hide();
//   }
// }
//
// const rabbit = new Rabbit('White rabbit');
// rabbit.run(25);
// rabbit.stop();

// class Clock {
//   constructor({ template }) {
//     this.template = template;
//   }
//
//   render() {
//     let date = new Date();
//
//     let hours = date.getHours();
//     if (hours < 10) hours = '0' + hours;
//
//     let minutes = date.getMinutes();
//     if (minutes < 10) minutes = '0' + minutes;
//
//     let seconds = date.getSeconds();
//     if (seconds < 10) seconds = '0' + seconds;
//
//     let output = this.template
//       .replace('h', hours)
//       .replace('m', minutes)
//       .replace('s', seconds);
//
//     console.log(output);
//   }
//
//   stop() {
//     clearInterval(this.timer);
//   }
//
//   start() {
//     this.render();
//     this.timer = setInterval(() => this.render(), 1000);
//   }
// }
//
// class ExtendedClock extends Clock {
//   constructor(options) {
//     super(options);
//     let { precision = 1000 } = options;
//     this.precision = precision;
//   }
//
//   start() {
//     this.render();
//     this.timer = setInterval(() => this.render(), this.precision);
//   }
// }
//
// let clock = new ExtendedClock({ template: 'h:m:s', precision: 2000 });

// class Article {
//   constructor(title, date) {
//     this.title = title;
//     this.date = date;
//   }
//
//   static compare(articleA, articleB) {
//     return articleA.date - articleB.date;
//   }
//
//   static createTodays() {
//     return new this('Todays digest', new Date());
//   }
// }
//
// let articles = [
//   new Article('HTML', new Date(2019, 1, 1)),
//   new Article('CSS', new Date(2019, 0, 1)),
//   new Article('JavaScript', new Date(2019, 11, 1)),
// ];
//
// let article = Article.createTodays();
//
// articles.sort(Article.compare);
// console.log(articles);
//
// console.log(article.title);

// class CoffeeMachine {
//   _waterAmount = 0;
//
//   // set waterAmount(value) {
//   //   if (value < 0) {
//   //     value = 0;
//   //   }
//   //
//   //   this._waterAmount = value;
//   // }
//   //
//   // get waterAmount() {
//   //   return this._waterAmount;
//   // }
//
//   setWaterAmount(value) {
//     if (value < 0) {
//       value = 0;
//     }
//
//     this._waterAmount = value;
//   }
//
//   getWaterAmount() {
//     return this._waterAmount;
//   }
//
//   constructor(power) {
//     this._power = power;
//   }
//
//   getPower() {
//     return this._power;
//   }
// }
//
// let coffeeMachine = new CoffeeMachine(100);
// coffeeMachine.setWaterAmount(-3);
// console.log('setting incorrect water level', coffeeMachine.getWaterAmount());
// coffeeMachine.setWaterAmount(5);
// console.log('setting correct level', coffeeMachine.getWaterAmount());
//
// console.log(`Power: ${coffeeMachine.getPower()} Wt`);
// coffeeMachine._power = 25;
// console.log(`Power: ${coffeeMachine.getPower()} Wt`);

// class CoffeeMachine {
//   #waterLimit = 200;
//
//   #fixWaterLimit(value) {
//     if (value < 0) return 0;
//     if (value > this.#waterLimit) return this.#waterLimit;
//   }
//
//   setWaterAmount(value) {
//     this.#waterLimit = this.#fixWaterLimit(value);
//   }
// }
//
// const coffeeMachine = new CoffeeMachine();
// console.log(typeof coffeeMachine);

// class CoffeeMachine {
//   #waterAmount = 0;
//
//   get waterAmount() {
//     return this.#waterAmount;
//   }
//
//   set waterAmount(value) {
//     if (value < 0) value = 0;
//     this.#waterAmount = value;
//   }
// }
//
// let coffeeMachine = new CoffeeMachine();
// coffeeMachine.waterAmount = 100;
// console.log(coffeeMachine.waterAmount);

// class PowerArray extends Array {
//   isEmpty() {
//     return this.length === 0;
//   }
// }
//
// let arr = new PowerArray(1, 2, 5, 10, 50);
// console.log(arr.isEmpty());
//
// let filteredArr = arr.filter((item) => item >= 10);
// console.log(filteredArr);
// console.log(Array.isArray(filteredArr));
// console.log(filteredArr.isEmpty());
//
// console.log(arr.constructor === PowerArray);

// const sayHiMixin = {
//   sayHi() {
//     console.log(`Hi, ${this.name}.`);
//   },
//
//   sayBye() {
//     console.log(`Bye, ${this.name}.`);
//   },
// };
//
// class User {
//   constructor(name) {
//     this.name = name;
//   }
// }
//
// Object.assign(User.prototype, sayHiMixin);
// new User('Huilan').sayBye();

// let json = '{"age":30, "name":"Nay"}';
//
// try {
//   let user = JSON.parse(json);
//
//   if (!user.name) {
//     throw new SyntaxError('Incomplete data: name property is absent');
//   }
//
//   blabla();
//
//   console.log(user.name);
// } catch (err) {
//   if (err instanceof SyntaxError) {
//     console.log('JSON Error: ' + err.message);
//   } else {
//     throw err;
//   }
// }

// let num = +prompt('Enter positiv integer', 35);
//
// let diff, result;
//
// function fib(n) {
//   if (n < 0 || Math.trunc(n) !== n) {
//     throw new Error('n must be positiv integer');
//   }
//
//   return n <= 1 ? n : fib(n - 1) + fib(n - 2);
// }
//
// let start = Date.now();
//
// try {
//   result = fib(num);
// } catch (err) {
//   result = 0;
// } finally {
//   diff = Date.now() - start;
// }
//
// console.log(result || 'error occured');
//
// console.log(`execution lasted ${diff} ms`);

// function func() {
//   try {
//     return 1;
//   } catch (err) {
//   } finally {
//     console.log('finally');
//   }
// }
//
// console.log(func()); // NOTE: interesting behavior

// class ReadError extends Error {
//   constructor(message, cause) {
//     super(message);
//     this.cause = cause;
//     this.name = 'ReadError';
//   }
// }
//
// class MyError extends Error {
//   constructor(message) {
//     super(message);
//     this.name = this.constructor.name;
//   }
// }
//
// class ValidationError extends MyError {}
//
// class PropertyRequiredError extends ValidationError {
//   constructor(property) {
//     super('No property: ' + property);
//     this.property = property;
//   }
// }
//
// function validateUser(user) {
//   if (!user.name) {
//     throw new PropertyRequiredError('name');
//   }
//
//   if (!user.age) {
//     throw new PropertyRequiredError('age');
//   }
// }
//
// function readUser(json) {
//   let user;
//
//   try {
//     user = JSON.parse(json);
//   } catch (err) {
//     if (err instanceof SyntaxError) {
//       throw new ReadError('SyntaxError', err);
//     } else {
//       throw err;
//     }
//   }
//
//   try {
//     validateUser(user);
//   } catch (err) {
//     if (err instanceof ValidationError) {
//       throw new ReadError('Validation Error', err);
//     } else {
//       throw err;
//     }
//   }
// }
//
// try {
//   readUser('{"bad": "json", "name": "ame"}');
// } catch (err) {
//   if (err instanceof ReadError) {
//     console.log(err);
//     console.log('Original error: ', err.message);
//   } else {
//     throw err;
//   }
// }

// class FormatError extends SyntaxError {
//   constructor(message) {
//     super(message);
//     this.name = 'FormatError';
//   }
// }
//
// let err = new FormatError('formatting error');
//
// console.log(err.name);
// console.log(err.message);
// console.log(err.stack);
//
// console.log(err instanceof FormatError);
// console.log(err instanceof SyntaxError);

// function loadScript(src, callback) {
//   let script = document.createElement('script');
//   script.src = src;
//   script.onload = () => callback(script);
//   document.head.append(script);
// }
//
// loadScript(
//   'https://cdnjs.cloudflare.com/ajax/libs/lodash.js/3.2.0/lodash.js',
//   (script) => {
//     console.log(`Cool, the script ${script.src} is loaded`);
//     console.log(_);
//   },
// );

// let promise = new Promise((resolve, reject) => {
//   setTimeout(() => reject('Ooops'), 4000);
// });
//
// promise.catch(console.log);
//
// let promise1 = new Promise((resolve) => {
//   setTimeout(() => resolve('Done'), 5000);
// });
//
// promise1.then(console.log);

// function loadScript(src) {
//   return new Promise(function (resolve, reject) {
//     let script = document.createElement('script');
//     script.src = src;
//
//     script.onload = () => resolve(script);
//     script.onerror = () => reject(new Error(`Fail to load script ${src}`));
//
//     document.head.append(script);
//   });
// }
//
// let promise = loadScript(
//   'https://cdnjs.cloudflare.com/ajax/libs/lodash.js/3.2.0/lodash.js',
// );
//
// promise.then(
//   (script) => console.log(`${script.src} is loaded`),
//   (error) => console.log(`Error: ${error.message}`),
// );
//
// promise.then((script) => console.log('One more handler...'));

// function delay(ms) {
//   return new Promise((resolve) => {
//     setTimeout(resolve, ms);
//   });
// }
//
// delay(3000).then(() => console.log('After 3 seconds'));

// fetch('https://api.github.com/users/Bleachigo')
//   .then((response) => response.json())
//   .then(
//     (githubUser) =>
//       new Promise(function (resolve, reject) {
//         let img = document.createElement('img');
//         img.src = githubUser.avatar_url;
//         img.className = 'promise-avatar-example';
//         document.body.append(img);
//
//         setTimeout(() => {
//           img.remove();
//           resolve(githubUser);
//         }, 3000);
//       }),
//   );

// fetch('./users/user.bson')
//   .then((response) => response.json())
//   .then((user) => fetch(`https://api.github.com/users/${user.name}`))
//   .then((response) => response.json())
//   .then(
//     (githubUser) =>
//       new Promise((resolve, reject) => {
//         let img = document.createElement('img');
//         img.src = githubUser.avatar_url;
//         img.className = 'git-user-avatar';
//         document.body.append(img);
//
//         setTimeout(() => {
//           img.remove();
//           resolve(githubUser);
//         }, 3000);
//       }),
//   )
//   .catch((err) => console.log(err.message));

// function loadJson(url) {
//   return fetch(url).then((response) => response.json());
// }
//
// function loadGithubUser(name) {
//   return loadJson(`https://api.github.com/users/${name}`);
// }
//
// function showAvatar(githubUser) {
//   return new Promise((resolve, reject) => {
//     let img = document.createElement('img');
//     img.src = githubUser.avatar_url;
//     img.className = 'git-user-avatar';
//     document.body.append(img);
//
//     setTimeout(() => {
//       console.log('from timeout', githubUser);
//       img.remove();
//       resolve(githubUser);
//     }, 3000);
//   });
// }
//
// async function showAvatar() {
//   let response = await fetch('./users/user.json');
//   let user = await response.json();
//
//   let githubResponse = await fetch(`https://api.github.com/users/${user.name}`);
//   let githubUser = await githubResponse.json();
//
//   let img = document.createElement('img');
//   img.src = githubUser.avatar_url;
//   document.body.append(img);
//
//   await new Promise((resolve, reject) => setTimeout(resolve, 3000));
//
//   img.remove();
//
//   return githubUser;
// }
//
// showAvatar();
//
// loadJson('./users/user.json')
//   .then((user) => loadGithubUser(user.name))
//   .then(showAvatar)
//   .then((githubUser) => console.log(`End of show ${githubUser.login}`));

// fetch('https://no-such-server.bugaga')
//   .then((response) => {
//     console.log(response);
//     return response.json();
//   })
//   .catch((error) => console.log(error));

// new Promise((resolve, reject) => {
//   throw new Error('Error');
// }).catch(console.log);
//
// new Promise((resolve, reject) => {
//   reject(new Error('Error'));
// }).catch(console.log);

// new Promise((resolve, reject) => {
//   resolve('ok');
// })
//   .then((result) => {
//     baboo();
//   })
//   .catch(console.log);

// new Promise((resolve, reject) => {
//   throw new Error('Помилка');
// })
//   .catch((err) => {
//     console.log('Error is handled. Continue to work.');
//   })
//   .then(() => {
//     console.log('Control passed to the next "then"');
//   });

// new Promise((resolve, reject) => {
//   throw new Error('Помилка!');
// })
//   .catch((err) => {
//     if (err instanceof URIError) {
//       console.log('Обробляємо помилку');
//     } else {
//       console.log('Не можу обробити помилку');
//
//       throw err;
//     }
//   })
//   .then(() => {
//     console.log('Ця функція не спрацює');
//   })
//   .catch((err) => {
//     console.log(`Невідома помилка ${err}`);
//   });

// window.addEventListener('unhandledrejection', function (event) {
//   console.log(event.promise);
//   console.log(event.reason);
// });
//
// new Promise(() => {
//   fincton();
// }).then(() => {
//   console.log('Something here');
// });

// new Promise((resolve, reject) => {
//   setTimeout(() => {
//     throw new Error('Ooops!');
//   }, 1000);
// }).catch(alert);

// Promise.all([
//   new Promise((resolve) => setTimeout(() => resolve(1), 3000)),
//   new Promise((resolve) => setTimeout(() => resolve(2), 2000)),
//   new Promise((resolve) => setTimeout(() => resolve(3), 1000)),
// ]).then(console.log);

// let urls = [
//   'https://api.github.com/users/iaan',
//   'https://api.github.com/users/rembo',
//   'https://api.github.com/users/jery',
// ];
//
// let requests = urls.map((url) => fetch(url));
//
// Promise.all(requests).then((responses) =>
//   responses.forEach((response) =>
//     console.log(`${response.url}: ${response.status}`),
//   ),
// );

// fetch(`https://jsonplaceholder.typicode.com/users?name=Leanne Graham`)
//   .then((response) => {
//     console.log(response);
//     console.log(`${response.url}: ${response.status}`);
//
//     return response.json();
//   })
//   .then((user) => console.log(JSON.stringify(user, null, 2)));

// let names = ['Leanne Graham', 'Ervin Howell', 'Clemenine Bauch'];
//
// let requests = names.map((name) =>
//   fetch(`https://jsonplaceholder.typicode.com/users?name=${name}`),
// );
//
// Promise.all(requests)
//   .then((responses) => {
//     for (let response of responses) {
//       console.log(`${response.url}: ${response.status}`);
//     }
//
//     return responses;
//   })
//   .then((responses) => Promise.all(responses.map((r) => r.json())))
//   .then((users) => users.forEach((user) => console.log(user[0].name)));
//
// Promise.allSettled(requests).then((results) => {
//   results.forEach((result, num) => {
//     if (result.status === 'fulfilled') {
//       console.log(`${requests[num]}: ${result.value.status}`);
//     }
//
//     if (result.status === 'rejected') {
//       console.log(`${requests[num]}: ${result.reason}`);
//     }
//   });
// });

// class HttpError extends Error {
//   constructor(response) {
//     super(`${response.status} for ${response.url}`);
//     this.name = 'HttpError';
//     this.response = response;
//   }
// }
//
// async function loadJson(url) {
//   let response = await fetch(url);
//
//   if (response.status === 200) {
//     let json = await response.json();
//     return json;
//   } else {
//     throw new HttpError(response);
//   }
// }
//
// async function demoGithubUser() {
//   let user;
//
//   while (true) {
//     let name = prompt('Enter user name', 'name?');
//
//     try {
//       user = await loadJson(
//         `https://jsonplaceholder.typicode.com/users?name=${name}`,
//       );
//       break;
//     } catch (err) {
//       if (err instanceof HttpError && err.response.status === 404) {
//         console.log('No such user. Please enter again.');
//       } else {
//         throw err;
//       }
//     }
//   }
//
//   console.log(`Name and surname: ${user[0].name}`);
//   return user;
// }
//
// demoGithubUser();

// async function wait() {
//   await new Promise((resolve) => setTimeout(resolve, 1000));
//
//   return 10;
// }
//
// function f() {
//   wait().then((result) => console.log(result));
// }
//
// f();

// function* generateSequence() {
//   yield 1;
//   yield 2;
//   return 3;
// }
//
// let generator = generateSequence();
//
// let one = generator.next();
// let two = generator.next();
// let three = generator.next();
//
// console.log(JSON.stringify(one));
// console.log(JSON.stringify(two));
// console.log(JSON.stringify(three));

// function* generateSequence(start, end) {
//   for (let i = start; i <= end; i++) yield i;
// }
//
// function* generatePasswords() {
//   yield* generateSequence(48, 57);
//
//   yield* generateSequence(65, 90);
//
//   yield* generateSequence(97, 122);
// }
//
// let str = '';
//
// for (let code of generatePasswords()) {
//   str += String.fromCharCode(code);
// }
//
// console.log(str);

// function* gen() {
//   let result = yield '2 + 2 = ?';
//
//   console.log(result);
// }
//
// let generator = gen();
//
// let question = generator.next().value;
//
// generator.next(6);

// let range = {
//   from: 1,
//   to: 5,
//
//   [Symbol.asyncIterator]() {
//     return {
//       current: this.from,
//       last: this.to,
//
//       async next() {
//         await new Promise((resolve) => setTimeout(resolve, 1000));
//
//         if (this.current <= this.last) {
//           return { done: false, value: this.current++ };
//         } else {
//           return { done: true };
//         }
//       },
//     };
//   },
// };
//
// (async () => {
//   for await (let value of range) {
//     console.log(value);
//   }
// })();

// let range = {
//   from: 1,
//   to: 5,
//
//   *[Symbol.iterator]() {
//     for (let value = this.from; value <= this.to; value++) {
//       yield value;
//     }
//   },
// };
//
// for (let value of range) {
//   console.log(value);
// }

// async function* generateSequence(start, end) {
//   for (let i = start; i <= end; i++) {
//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     yield i;
//   }
// }
//
// (async () => {
//   let generator = generateSequence(1, 5);
//   for await (let value of generator) {
//     console.log(value);
//   }
// })();

// let range = {
//   from: 1,
//   to: 5,
//
//   async *[Symbol.asyncIterator]() {
//     for (let value = this.from; value <= this.to; value++) {
//       await new Promise((resolve) => setTimeout(resolve, 1000));
//       yield value;
//     }
//   },
// };
//
// (async () => {
//   for await (let value of range) {
//     console.log(value);
//   }
// })();

// async function* fetchCommmits(repo) {
//   let url = `https://api.github.com/repos/${repo}/commits`;
//
//   while (url) {
//     const response = await fetch(url, {
//       headers: { 'User-Agent': 'My script' },
//     });
//
//     const body = await response.json();
//
//     let nextPage = response.headers.get('Link').match(/<(.*?)>; rel="next"/);
//     nextPage = nextPage?.[1];
//
//     url = nextPage;
//
//     for (let commit of body) {
//       yield commit;
//     }
//   }
// }
//
// (async () => {
//   let count = 0;
//
//   for await (const commit of fetchCommmits(
//     'Bleachigo/node-express-mongoose-70',
//   )) {
//     console.log(commit);
//
//     if (++count === 100) {
//       break;
//     }
//   }
// })();

// let numbers = [1, 2, 3];
//
// numbers = new Proxy(numbers, {
//   get(target, prop) {
//     if (prop in target) {
//       return target[prop];
//     } else {
//       return 0;
//     }
//   },
// });
//
// console.log(numbers[1]);
// console.log(numbers[123]);

// let numbers = [];
//
// numbers = new Proxy(numbers, {
//   set(target, prop, value) {
//     if (typeof value === 'number') {
//       target[prop] = value;
//       return true;
//     } else {
//       return false;
//     }
//   },
// });
//
// numbers.push(1);
// numbers.push(2);
//
// console.log('Length: ' + numbers.length);
//
// numbers.push('test');

// let dictionary = {
//   russians: 'підари',
//   putin: 'хуйло',
// };
//
// dictionary = new Proxy(dictionary, {
//   get(target, phrase) {
//     if (phrase in target) {
//       return target[phrase];
//     } else {
//       return 'russians are biowaste';
//     }
//   },
// });
//
// console.log(dictionary['putin']);
// console.log(dictionary['SVO']);
// console.log(dictionary['russians']);

// let user = {
//   name: 'Harry',
//   age: 30,
//   _password: 12345,
// };
//
// user = new Proxy(user, {
//   ownKeys(target) {
//     return Object.keys(target).filter((key) => !key.startsWith('_'));
//   },
// });
//
// for (let key in user) {
//   console.log(key);
// }
//
// console.log(Object.keys(user));
// console.log(Object.values(user));

// let user = {};
//
// user = new Proxy(user, {
//   ownKeys(target) {
//     return ['a', 'b', 'c'];
//   },
//
//   getOwnPropertyDescriptor(target, p) {
//     return { enumerable: true, configurable: true };
//   },
// });
//
// console.log(Object.keys(user));

// let user = {
//   name: 'Harry',
//   age: 30,
//   _password: 12345,
//   isAdmin: false,
// };
//
// user = new Proxy(user, {
//   get(target, p) {
//     if (p.startsWith('_')) {
//       throw new Error('Access denied');
//     }
//
//     let value = target[p];
//     return typeof value === 'function' ? value.bind(target) : value;
//   },
//
//   set(target, prop, value) {
//     if (prop.startsWith('_')) {
//       throw new Error('Access denied');
//     } else {
//       target[prop] = value;
//
//       return true;
//     }
//   },
//
//   deleteProperty(target, prop) {
//     if (prop.startsWith('_')) {
//       throw new Error('Access denied');
//     } else {
//       delete target[prop];
//
//       return true;
//     }
//   },
//
//   ownKeys(target) {
//     return Object.keys(target).filter((key) => !key.startsWith('_'));
//   },
// });
//
// try {
//   console.log(user._password);
// } catch (err) {
//   console.log(err.message);
// }
//
// try {
//   user._password = 'test';
// } catch (err) {
//   console.log(err.message);
// }
//
// try {
//   delete user._password;
// } catch (err) {
//   console.log(err.message);
// }
//
// for (let key in user) {
//   console.log(key);
// }

// let range = {
//   start: 1,
//   end: 10,
// };
//
// range = new Proxy(range, {
//   has(target, p) {
//     return p >= target.start && p <= target.end;
//   },
// });
//
// console.log(4 in range);
// console.log(0 in range);
// console.log(9 in range);
// console.log(10 in range);

// function delay(f, ms) {
//   return new Proxy(f, {
//     apply(target, thisArg, argArray) {
//       setTimeout(() => target.apply(thisArg, argArray), ms);
//     },
//   });
// }
//
// function sayHi(user) {
//   console.log(`Hi, ${user}`);
// }
//
// sayHi = delay(sayHi, 3000);
//
// console.log(sayHi.length);
//
// sayHi('Mike');

// let user = {
//   name: 'Jim',
//   age: 23,
// };
//
// user = new Proxy(user, {
//   get(target, prop, receiver) {
//     console.log(`GET ${prop}`);
//     return Reflect.get(target, prop, receiver);
//   },
//
//   set(target, prop, newValue, receiver) {
//     console.log(`SET ${prop} = ${newValue}`);
//     return Reflect.set(target, prop, newValue, receiver);
//   },
// });
//
// let name = user.name;
// user.name = 'Tedd';

// let user = {
//   _name: 'Guest',
//
//   get name() {
//     return this._name;
//   },
// };
//
// let userProxy = new Proxy(user, {
//   get(target, p, receiver) {
//     return Reflect.get(...arguments);
//   },
// });
//
// let admin = {
//   __proto__: userProxy,
//   _name: 'Admin',
// };
//
// console.log(admin.name);

// let map = new Map();
//
// let proxy = new Proxy(map, {
//   get(target, p, receiver) {
//     let value = Reflect.get(...arguments);
//     return typeof value === 'function' ? value.bind(target) : value;
//   },
// });
//
// proxy.set('test', 1);
// console.log(proxy.get('test'));

// class User {
//   #name = 'Guest';
//
//   getName() {
//     return this.#name;
//   }
// }
//
// let user = new User();
//
// user = new Proxy(user, {
//   get(target, p, receiver) {
//     let value = Reflect.get(...arguments);
//     return typeof value === 'function' ? value.bind(target) : value;
//   },
// });
//
// console.log(user.getName());

// let allUsers = new Set();
//
// class User {
//   constructor(name) {
//     this.name = name;
//     allUsers.add(this);
//   }
// }
//
// let user = new User('Matt');
//
// console.log(allUsers.has(user));
//
// user = new Proxy(user, {});
//
// console.log(allUsers.has(user));

// let object = {
//   data: 'important data',
// };
//
// let { proxy, revoke } = Proxy.revocable(object, {});
//
// console.log(proxy.data);
//
// revoke();
//
// console.log(proxy.data);

// let revokes = new WeakMap();
//
// let object = {
//   data: 'Important data',
// };
//
// let { proxy, revoke } = Proxy.revocable(object, {});
//
// revokes.set(proxy, revoke);
//
// revoke = revokes.get(proxy);
// revoke();
//
// console.log(proxy.data);

// let user = {
//   name: 'Kelie',
// };
//
// function wrap(target) {
//   return new Proxy(target, {
//     get(target, p, receiver) {
//       if (p in target) {
//         return Reflect.get(target, p, receiver);
//       } else {
//         throw new ReferenceError(`No such property: ${p}`);
//       }
//     },
//   });
// }
//
// user = wrap(user);
//
// console.log(user.age);

// let td = table.rows[0].cells[1];
// td.style.backgroundColor = 'tomato';
//
// for (let elem of document.body.children) {
//   if (elem.matches('table[id=table]')) {
//     console.log('Table: ' + table.id);
//   }
// }
//
// setInterval(() => (td.hidden = !td.hidden), 500);
//
// let chapter = document.querySelector('.chapter');
//
// console.log(chapter.closest('.book'));
// console.log(chapter.closest('.contents'));
//
// let divs = document.getElementsByTagName('div');
// console.log('divs length', divs.length);
// let div = document.createElement('div');
// document.body.append(div);

// let list = document.querySelector('.book');
//
// for (let li of list.querySelectorAll('li')) {
//   let title = li.firstChild.data;
//   console.log(title);
//   console.log(li.querySelectorAll('li').length);
// }

// let script = document.querySelector('script');
// console.log(script.getAttribute('src'));
//
// let list = document.getElementById('book');
// list.setAttribute('Test', 123);
//
// console.log(script.outerHTML, list.outerHTML);
//
// for (let attr of list.attributes) {
//   console.log(`${attr.name}=${attr.value}`);
// }

// let checkbox = document.querySelector('input');
// console.log(checkbox.getAttribute('checked'));
// console.log(checkbox.checked);
//
// console.log(a.getAttribute('href'));
// console.log(a.href);

// let user = {
//   name: 'Alex',
//   age: 34,
// };
//
// for (let div of document.querySelectorAll('[data-info]')) {
//   let field = div.dataset.info;
//   div.textContent = user[field];
// }

// let selector = 'a[href*="://"]:not([href^="http://internal.com"])';
// let links = document.querySelectorAll(selector);
//
// links.forEach((link) => (link.style.color = 'orange'));

// let div = document.createElement('div');
//
// div.className = 'alert';
// div.id = 'id';
// div.innerHTML =
//   '<strong>Hi everyone!</strong> You have read important message.';
//
// document.body.append(div);
// // setTimeout(() => div.remove(), 3000);
//
// let secondDiv = document.createElement('div');
//
// secondDiv.className = 'second';
// secondDiv.innerHTML = '<strong>Attention!</strong> I am not a previous.';
//
// document.body.append(secondDiv);
//
// div.insertAdjacentHTML('beforebegin', '<p>Hi!</p>');
// div.after('after');
//
// secondDiv.after(div);
//
// let div3 = div.cloneNode(true);
//
// div3.querySelector('strong').innerHTML = 'Bye there!';
//
// secondDiv.before(div3);

// function clear(elem) {
//   elem.innerHTML = '';
// }
//
// clear(document.querySelector('ul'));

// let list = document.querySelector('ul');
//
// while (true) {
//   let data = prompt('Enter data', '');
//
//   if (!data) {
//     break;
//   }
//
//   let li = document.createElement('li');
//   li.textContent = data;
//   list.append(li);
// }

// const data = {
//   Риба: {
//     форель: {},
//     лосось: {},
//   },
//
//   Дерева: {
//     Величезні: {
//       дуб: {},
//       секвоя: {},
//     },
//     Квітучі: {
//       сакура: {},
//       яблуня: {},
//     },
//   },
// };
//
// function createTree(container, obj) {
//   container.append(createTreeDom(obj));
// }
//
// function createTreeDom(obj) {
//   if (!Object.keys(obj)) return;
//
//   let ul = document.createElement('ul');
//
//   for (let key in obj) {
//     let li = document.createElement('li');
//     li.innerHTML = key;
//
//     let childrenUl = createTreeDom(obj[key]);
//     if (childrenUl) {
//       li.append(childrenUl);
//     }
//
//     ul.append(li);
//   }
//
//   return ul;
// }
//
// let container = document.querySelector('.container');
// // createTree(container, data);
//
// function createTree1(container, obj) {
//   container.innerHTML = createTreeText(obj);
// }
//
// function createTreeText(obj) {
//   let li = '';
//   let ul;
//
//   for (let key in obj) {
//     li += '<li>' + key + createTreeText(obj[key]) + '</li>';
//   }
//
//   if (li) {
//     ul = '<ul>' + li + '</ul>';
//   }
//
//   return ul || '';
// }
//
// createTree1(container, data);

// let lis = document.getElementsByTagName('li');
//
// for (let li of lis) {
//   let descendantsCount = li.getElementsByTagName('li').length;
//
//   if (!descendantsCount) continue;
//
//   li.firstChild.data += ' [' + descendantsCount + ']';
// }

// function createCalendar(elem, year, month) {
//   let mon = month - 1;
//   let date = new Date(year, mon);
//
//   let table =
//     '<table><tr><th>ПН</th><th>ВТ</th><th>СР</th><th>ЧТ</th><th>ПТ</th><th>СБ</th><th>НД</th></tr><tr>';
//
//   for (let i = 0; i < getDay(date); i++) {
//     table += '<td></td>';
//     console.log(i);
//   }
//
//   while (date.getMonth() === mon) {
//     table += '<td>' + date.getDate() + '</td>';
//
//     if (getDay(date) % 7 === 6) {
//       table += '</tr><tr>';
//     }
//
//     date.setDate(date.getDate() + 1);
//     console.log('?');
//   }
//
//   if (getDay(date) != 0) {
//     for (let i = getDay(date); i < 7; i++) {
//       table += '<td></td>';
//     }
//     console.log('3rd');
//   }
//
//   table += '</tr></table>';
//
//   elem.innerHTML = table;
// }
//
// function getDay(date) {
//   let day = date.getDay();
//
//   if (day === 0) day = 7;
//
//   return day - 1;
// }
//
// let calendar = document.getElementById('calendar');
// createCalendar(calendar, 2026, 12);

// let timerId;
//
// function update() {
//   let clock = document.getElementById('clock');
//   let date = new Date();
//
//   let hours = date.getHours();
//   if (hours < 10) hours = '0' + hours;
//   clock.children[0].innerHTML = hours;
//
//   let minutes = date.getMinutes();
//   if (minutes < 10) minutes = '0' + minutes;
//   clock.children[1].innerHTML = minutes;
//
//   let seconds = date.getSeconds();
//   if (seconds < 10) seconds = '0' + seconds;
//   clock.children[2].innerHTML = seconds;
// }
//
// function clockStart() {
//   if (!timerId) {
//     timerId = setInterval(update, 1000);
//   }
//
//   update();
// }
//
// function clockStop() {
//   clearInterval(timerId);
//   timerId = null;
// }
//
// clockStart();
//
// let firstLi = document.getElementById('one');
// firstLi.insertAdjacentHTML('afterend', '<li>2</li><li>3</li>');

// let table = document.querySelector('table');
//
// let sortedRows = Array.from(table.tBodies[0].rows).sort((rowA, rowB) =>
//   rowA.cells[0].innerHTML.localeCompare(rowB.cells[0].innerHTML),
// );
//
// table.tBodies[0].append(...sortedRows);
//
// document.body.style.display = 'none';
// setTimeout(() => (document.body.style.display = ''), 1000);

// function showNotification({ top = 0, right = 0, className, html }) {
//   let notification = document.createElement('div');
//   notification.className = 'notification';
//
//   if (className) {
//     notification.classList.add(className);
//   }
//
//   notification.style.top = top + 'px';
//   notification.style.right = right + 'px';
//
//   notification.innerHTML = html;
//   document.body.append(notification);
//
//   setTimeout(() => notification.remove(), 1500);
// }
//
// let i = 1;
//
// setInterval(() => {
//   showNotification({
//     top: 10,
//     right: 10,
//     className: 'welcome',
//     html: 'Hello' + i++,
//   });
// }, 2000);

// function positionAt(anchor, position, elem) {
//   let anchorCoords = getCoords(anchor);
//
//   switch (position) {
//     // case 'top':
//     //   elem.style.left = anchorCoords.left + 'px';
//     //   elem.style.top = anchorCoords.top - elem.offsetHeight + 'px';
//     //   break;
//     //
//     // case 'right':
//     //   elem.style.left = anchorCoords.left + elem.offsetWidth + 'px';
//     //   elem.style.top = anchorCoords.top + 'px';
//     //   break;
//     //
//     // case 'bottom':
//     //   elem.style.left = anchorCoords.left + 'px';
//     //   elem.style.top = anchorCoords.top + elem.offsetHeight + 'px';
//     //   break;
//     case 'top-out':
//       elem.style.left = anchorCoords.left + 'px';
//       elem.style.top = anchorCoords.top - elem.offsetHeight + 'px';
//       break;
//
//     case 'right-out':
//       elem.style.left = anchorCoords.right + 'px';
//       elem.style.top = anchorCoords.top + 'px';
//       break;
//
//     case 'bottom-out':
//       elem.style.left = anchorCoords.left + 'px';
//       elem.style.top = anchorCoords.bottom + 'px';
//       break;
//     case 'top-in':
//       elem.style.left = anchorCoords.left + 'px';
//       elem.style.top = anchorCoords.top + 'px';
//       break;
//
//     case 'right-in':
//       elem.style.left = anchorCoords.right - elem.offsetWidth + 'px';
//       elem.style.top = anchorCoords.top + 'px';
//       break;
//
//     case 'bottom-in':
//       elem.style.left = anchorCoords.left + 'px';
//       elem.style.top = anchorCoords.bottom - elem.offsetHeight + 'px';
//       break;
//   }
// }
//
// function getCoords(anchor) {
//   let anch = anchor.getBoundingClientRect();
//
//   return {
//     top: anch.top + window.pageYOffset,
//     right: anch.right + window.pageXOffset,
//     bottom: anch.bottom + window.pageYOffset,
//     left: anch.left + window.pageXOffset,
//   };
// }
//
// function showNote(anchor, position, html) {
//   let note = document.createElement('div');
//
//   note.className = 'note';
//   note.innerHTML = html;
//   document.body.append(note);
//
//   positionAt(anchor, position, note);
// }
//
// let elem = document.getElementById('element');
// // showNote(elem, 'top', 'note above');
// // showNote(elem, 'right', 'note at the right');
// // showNote(elem, 'bottom', 'note at the bottom');
// showNote(elem, 'top-out', '');
// showNote(elem, 'right-out', '');
// showNote(elem, 'bottom-out', '');
// showNote(elem, 'top-in', '');
// showNote(elem, 'right-in', '');
// showNote(elem, 'bottom-in', '');

// let elem = document.querySelector('.btn');
//
// function event1() {
//   console.log('Hi!');
// }
//
// function event2() {
//   console.log('Hi again!');
// }
//
// elem.addEventListener('click', event1);
// elem.addEventListener('click', event2);
//
// elem.removeEventListener('click', event2);

// let rect = document.querySelector('.rect');
//
// rect.onclick = function (event) {
//   console.log(event.type + ' on ' + event.currentTarget);
//   console.log('Coordinates: ' + event.clientX + ':' + event.clientY);
// };

// let elem = document.getElementById('element');
// let hider = document.querySelector('.btn');
//
// hider.addEventListener('click', () => {
//   hider.remove();
// });

// let field = document.querySelector('.field');
// let ball = document.querySelector('.ball');
//
// field.addEventListener('click', function (e) {
//   let fieldCoords = this.getBoundingClientRect();
//
//   let ballCoords = {
//     top: e.clientY - fieldCoords.top - field.clientTop - ball.clientHeight / 2,
//     left:
//       e.clientX - fieldCoords.left - field.clientLeft - ball.clientWidth / 2,
//   };
//
//   if (ballCoords.top < 0) ballCoords.top = 0;
//
//   if (ballCoords.left < 0) ballCoords.left = 0;
//
//   if (ballCoords.left + ball.clientWidth > field.clientWidth) {
//     ballCoords.left = field.clientWidth - ball.clientWidth;
//   }
//
//   if (ballCoords.top + ball.clientHeight > field.clientHeight) {
//     ballCoords.top = field.clientHeight - ball.clientHeight;
//   }
//
//   console.log(ballCoords.left + ' : ' + ballCoords.top);
//
//   ball.style.left = ballCoords.left + 'px';
//   ball.style.top = ballCoords.top + 'px';
// });

// let panes = document.querySelectorAll('.pane');
//
// for (let pane of panes) {
//   pane.insertAdjacentHTML(
//     'afterbegin',
//     '<button type="button" class="remove-btn">[x]</button>',
//   );
//
//   pane.firstChild.onclick = () => pane.remove();
// }

// let prev = document.querySelector('.prev');
// let next = document.querySelector('.next');
// let track = document.querySelector('.track');
// let slides = document.querySelectorAll('li');
//
// let width = 100;
// let count = 3;
// let position = 0;
//
// prev.addEventListener('click', () => {
//   position += width * count;
//   position = Math.min(position, 0);
//
//   track.style.transform = `translateX(${position}px`;
// });
//
// next.addEventListener('click', () => {
//   position -= width * count;
//   position = Math.max(position, -width * (slides.length - count));
//
//   track.style.transform = `translateX(${position}px`;
// });

// let table = document.querySelector('.table');
// let selectedTd;
//
// table.onclick = function (e) {
//   let td = e.target.closest('td');
//
//   if (!td) return;
//
//   if (!table.contains(td)) return;
//
//   highlight(td);
// };
//
// function highlight(td) {
//   if (selectedTd) {
//     selectedTd.classList.remove('highlighted');
//   }
//
//   selectedTd = td;
//   selectedTd.classList.add('highlighted');
// }
//
// class Menu {
//   constructor(elem) {
//     this._elem = elem;
//     elem.onclick = this.onClick.bind(this);
//   }
//
//   save() {
//     console.log('Saving');
//   }
//
//   load() {
//     console.log('Loading');
//   }
//
//   search() {
//     console.log('Searching');
//   }
//
//   onClick(event) {
//     let action = event.target.dataset.action;
//     if (action) {
//       this[action]();
//     }
//   }
// }
//
// new Menu(document.querySelector('.menu'));

// document.addEventListener('click', function (event) {
//   if (event.target.dataset.counter != 'undefined') {
//     event.target.value++;
//   }
// });

// document.addEventListener('click', function (event) {
//   let id = event.target.dataset.toggleId;
//   if (!id) return;
//
//   let elem = document.getElementById(id);
//
//   elem.hidden = !elem.hidden;
// });

// let container = document.querySelector('.container');
//
// container.addEventListener('click', function (event) {
//   if (event.target.className != 'remove-btn') return;
//
//   let pane = event.target.closest('.pane');
//   pane.remove();
// });

// let menu = document.querySelector('.menu');
//
// for (let li of document.querySelectorAll('li')) {
//   let span = document.createElement('span');
//   li.prepend(span);
//   span.append(span.nextSibling);
// }
//
// menu.onclick = function (event) {
//   if (event.target.tagName != 'SPAN') {
//     return;
//   }
//
//   let childrenContainer = event.target.parentNode.querySelector('ul');
//   if (!childrenContainer) return;
//
//   childrenContainer.hidden = !childrenContainer.hidden;
// };

// let sortedRows = Array.from(table.tBodies[0].rows).sort((rowA, rowB) =>
//   rowA.cells[0].innerHTML.localeCompare(rowB.cells[0].innerHTML),
// );
//
// table.tBodies[0].append(...sortedRows);

// let table = document.querySelector('.table');
//
// table.addEventListener('click', function (event) {
//   if (event.target.dataset.type == 'number') {
//     let sortedRows = Array.from(table.tBodies[0].rows).sort((rowA, rowB) => {
//       return rowA.cells[0].innerHTML - rowB.cells[0].innerHTML;
//     });
//
//     table.tBodies[0].append(...sortedRows);
//   }
//
//   if (event.target.dataset.type == 'string') {
//     let sortedRows = Array.from(table.tBodies[0].rows).sort((rowA, rowB) => {
//       return rowA.cells[1].innerHTML.localeCompare(rowB.cells[1].innerHTML);
//     });
//
//     table.tBodies[0].append(...sortedRows);
//   }
// });

// let table = document.querySelector('.table');
//
// table.addEventListener('click', function (e) {
//   if (e.target.tagName != 'TH') return;
//
//   let th = e.target;
//
//   sortGrid(th.cellIndex, th.dataset.type);
// });
//
// function sortGrid(collNum, type) {
//   let tbody = document.querySelector('tbody');
//   let rowsArray = Array.from(tbody.rows);
//   let compare;
//
//   switch (type) {
//     case 'number':
//       compare = function (rowA, rowB) {
//         return rowA.cells[collNum].innerHTML - rowB.cells[collNum].innerHTML;
//       };
//       break;
//
//     case 'string':
//       compare = function (rowA, rowB) {
//         return rowA.cells[collNum].innerHTML > rowB.cells[collNum].innerHTML
//           ? 1
//           : -1;
//       };
//       break;
//   }
//
//   rowsArray.sort(compare);
//   tbody.append(...rowsArray);
// }

// let tooltipElem;
//
// document.addEventListener('mouseover', function (event) {
//   let target = event.target;
//
//   let tooltipHtml = target.dataset.tooltip;
//   if (!tooltipHtml) return;
//
//   tooltipElem = document.createElement('div');
//   tooltipElem.className = 'tooltip';
//   tooltipElem.innerHTML = tooltipHtml;
//   document.body.append(tooltipElem);
//
//   let coords = target.getBoundingClientRect();
//
//   let left = coords.left + (target.offsetWidth - tooltipElem.offsetWidth) / 2;
//   if (left < 0) left = 0;
//
//   let top = coords.top - tooltipElem.offsetHeight - 5;
//   if (top < 0) {
//     top = coords.top + target.offsetHeight + 5;
//   }
//
//   tooltipElem.style.top = top + 'px';
//   tooltipElem.style.left = left + 'px';
// });
//
// document.addEventListener('mouseout', function () {
//   if (tooltipElem) {
//     tooltipElem.remove();
//     tooltipElem = null;
//   }
// });

// let contents = document.getElementById('contents');
//
// contents.addEventListener('click', function (e) {
//   function handleClick(href) {
//     let isLeaving = confirm(`Visit ${href}?`);
//     if (!isLeaving) e.preventDefault();
//   }
//
//   let target = e.target.closest('a');
//
//   if (target && contents.contains(target)) {
//     return handleClick(target.getAttribute('href'));
//   }
// });

// let galery = document.querySelector('.galery');
//
// galery.addEventListener('click', function (e) {
//   let target = e.target.closest('img');
//   if (!target) return;
//
//   let mainImg = document.querySelector('.main-img').firstElementChild;
//
//   mainImg.setAttribute('src', target.getAttribute('src'));
// });

// document.addEventListener('hello', function (event) {
//   alert('Hello from ' + event.target.tagName);
// });
//
// let event = new Event('hello', { bubbles: true });
// elem.dispatchEvent(event);

// let event = new MouseEvent('click', {
//   bubbles: true,
//   cancelable: true,
//   clientX: 100,
//   clientY: 100,
// });
//
// alert(event.clientX);

// elem.addEventListener('hello', function (event) {
//   alert(event.detail.name);
// });
//
// elem.dispatchEvent(
//   new CustomEvent('hello', {
//     detail: { name: 'JS' },
//   }),
// );

// function hide() {
//   let event = new CustomEvent('hide', {
//     cancelable: true,
//   });
//
//   if (!rabbit.dispatchEvent(event)) {
//     alert('Handler prevented action');
//   } else {
//     rabbit.hidden = true;
//   }
// }
//
// rabbit.addEventListener('hide', function (event) {
//   if (confirm('Invoke preventDefault?')) {
//     event.preventDefault();
//   }
// });

// let menu = document.getElementById('menu');
//
// menu.addEventListener('click', () => {
//   console.log(1);
//
//   setTimeout(() =>
//     menu.dispatchEvent(
//       new CustomEvent('menu-open', {
//         bubbles: true,
//       }),
//     ),
//   );
//
//   console.log(2);
// });
//
// document.addEventListener('menu-open', () => console.log('embeded event'));

// let button = document.getElementById('menu');
//
// button.addEventListener('click', (e) => {
//   if (e.altKey && e.shiftKey) {
//     console.log('Yeeeey!!!!!!');
//   }
// });

// let rect = document.querySelector('.rect');
//
// rect.addEventListener('copy', (e) => {
//   e.preventDefault();
//
//   console.log('The copying is blocked');
// });

// let list = document.querySelector('.character-list');
//
// list.addEventListener('click', function (e) {
//   let target = e.target;
//
//   if (target.tagName != 'LI') return;
//
//   if (e.ctrlKey || e.metaKey) {
//     toggleSelect(target);
//   } else {
//     singleSelect(target);
//   }
// });
//
// list.onmousedown = () => false;
//
// function toggleSelect(li) {
//   li.classList.toggle('selected');
// }
//
// function singleSelect(li) {
//   let selected = list.querySelectorAll('li');
//
//   for (let elem of selected) {
//     elem.classList.remove('selected');
//   }
//
//   li.classList.add('selected');
// }
//
// list.addEventListener('mouseover', (e) => {
//   if (e.target.tagName != 'LI') return;
//
//   console.log(e.target);
//   console.log(e.relatedTarget);
// });

// let table = document.querySelector('table');

// table.onmouseover = function (event) {
//   let target = event.target;
//   target.style.background = 'pink';
// };
//
// table.onmouseout = function (event) {
//   let target = event.target;
//   target.style.background = '';
// };

// let currentElem = null;
//
// table.onmouseover = function (event) {
//   if (currentElem) return;
//
//   let target = event.target.closest('td');
//
//   if (!target) return;
//
//   if (!table.contains(target)) return;
//
//   currentElem = target;
//   onEnter(currentElem);
// };
//
// table.onmouseout = function (event) {
//   if (!currentElem) return;
//
//   let relatedTarget = event.relatedTarget;
//
//   while (relatedTarget) {
//     if (relatedTarget == currentElem) return;
//
//     relatedTarget = relatedTarget.parentNode;
//   }
//
//   onLeave(currentElem);
//   currentElem = null;
// };
//
// let text = document.querySelector('textarea');
//
// function onEnter(elem) {
//   elem.style.background = 'pink';
//
//   text.value += `over -> ${currentElem.tagName}\n`;
//   text.scrollTop = 1e6;
// }
//
// function onLeave(elem) {
//   elem.style.background = '';
//
//   text.value += `out <- ${elem.tagName}\n`;
//   text.scrollTop = 1e6;
// }

// let ball = document.querySelector('.ball');
//
// ball.ondragstart = function () {
//   return false;
// };
//
// ball.onmousedown = function (event) {
//   let shiftX = event.pageX - ball.getBoundingClientRect().left;
//   let shiftY = event.pageY - ball.getBoundingClientRect().top;
//
//   ball.style.position = 'absolute';
//   ball.style.zIndex = 1000;
//
//   document.body.append(ball);
//
//   function moveAt(pageX, pageY) {
//     ball.style.left = pageX - shiftX + 'px';
//     // ball.style.top = pageY - shiftY + 'px';
//   }
//
//   moveAt(event.pageX, event.pageY);
//
//   function onMouseMove(event) {
//     moveAt(event.pageX, event.pageY);
//   }
//
//   document.addEventListener('mousemove', onMouseMove);
//
//   ball.onmouseup = function () {
//     document.removeEventListener('mousemove', onMouseMove);
//     ball.onmouseup = null;
//   };
// };

let bar = document.querySelector('.bar');
let slider = document.querySelector('.slider');

slider.ondragstart = function () {
  return false;
};

slider.onmousedown = function (event) {
  let shiftX = event.clientX - slider.getBoundingClientRect().left;

  document.addEventListener('mousemove', onMouseMove);
  document.addEventListener('mouseup', onMouseUp);

  function onMouseMove(event) {
    let newLeft = event.clientX - shiftX - bar.getBoundingClientRect().left;

    if (newLeft < 0) {
      newLeft = 0;
    }

    let rightEdge = bar.offsetWidth - slider.offsetWidth;

    if (newLeft > rightEdge) {
      newLeft = rightEdge;
    }

    slider.style.left = newLeft + 'px';
  }

  function onMouseUp() {
    document.removeEventListener('mouseup', onMouseUp);
    document.removeEventListener('mousemove', onMouseMove);
  }
};
