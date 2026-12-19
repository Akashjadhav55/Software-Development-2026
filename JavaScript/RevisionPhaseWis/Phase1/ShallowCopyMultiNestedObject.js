// Shallow Copy of Multi-Nested Object
/*
1. original.name
2. copy.name
3. original.address.city
4. copy.address.city
5. original.company.name
6. original.company.location.city
7. original.company === copy.company
*/

// let original = {
//   name: "Rahul",

//   address: {
//     city: "Mumbai",
//     country: "India",
//   },

//   company: {
//     name: "ABC",
//     location: {
//       city: "Pune",
//     },
//   },
// };

// let copy = { ...original };

// copy.address.city = "Delhi";
// copy.company.name = "Google";
// copy.company.location.city = "Bangalore";

// copy.name = "Amit";

// let shalloww = {
//   akash: "namee",
//   original: {
//     name: "originalAKash",
//     address: "THane",
//     company: "ZA",
//   },
// };

// let copyy = Object.assign({}, shalloww);

// console.log(shalloww);
// console.log(copyy);

// console.log(shalloww.akash);
// console.log(copyy.akash);
// console.log(shalloww.original);
// console.log(shalloww.original);

// copyy.akash = "Akash";

// console.log(shalloww.akash);
// console.log(copyy.akash);

function createCounter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const counterA = createCounter();
const counterB = createCounter();

counterA();
counterA();
counterB();
counterA();
counterB();

for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
