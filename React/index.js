// let message = "The message is \"Hello\"";
// console.log(message)
// console.log(message.indexOf("o"))



// let hello = {
//     name: "akash",
//     count: 0,
//     work: function () {
//         return this.name + "Jadhav"
//     },
//     addCount() {
//         this.count = this.count + 1
//         return this.count
//     }
// }

// console.log(hello.work())
// console.log(hello.addCount())
// console.log(hello.addCount())
// console.log(hello.addCount())
// console.log(hello.addCount())
// console.log(hello.addCount())


// const counter = {
//     value: 0,
//     add(amount) {
//         this.value = this.value + amount;
//         return this;
//     },
//     double() {
//         this.value = this.value * 2;
//         return this;
//     },
//     read() {
//         return this.value;
//     },
// };

// console.log(
//     counter.add(2).add(3).double().read())


const headline = {
    text: "",
    word(value) {
        this.text = this.text + value + " ";
        return this;
    },
    shout() {
        this.text = this.text.toUpperCase();
        return this;
    },
    read() {
        return this.text.trim();
    },
};

console.log(headline.word("methods").word("click").shout().read());