// Regular functions
function addNumbers(a, b) {
    return a + b;
}
console.log(addNumbers(2, 6));
// function expression
var divide = function (a, b) {
    return a / b;
};
console.log(divide(8, 2));
// arrow functions
var multiply = function (a, b) {
    return a * b;
};
var multiply1 = function (a, b) { return a * b; };
console.log(multiply(4, 2));
// optional parameters
function greet(username, greeting) {
    // return greeting + ' ' + username;
    // return `${greeting ? greeting : ''} ${username}`; // ternary operator
    return greeting ? "".concat(greeting, " ").concat(username) : "".concat(username); // ternary operator
}
console.log(greet('Nikhil'));
// default parameters
function greet1(username, greeting) {
    if (greeting === void 0) { greeting = 'Hi'; }
    // return greeting + ' ' + username;
    return "".concat(greeting, " ").concat(username); // ternary operator
}
console.log('Greet1: ', greet1('Nikhil', 'Hey'));
function getLength1(value) {
    return value.length;
}
console.log(getLength1('hello'));
console.log(getLength1([1, 2, 3]));
// Rest parameters
function sum() {
    var numbers = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numbers[_i] = arguments[_i];
    }
    // return numbers.reduce((total, num) => {
    //     return total + num;
    // }, 0);
    return numbers.reduce(function (total, num) { return total + num; }, 0);
}
console.log(sum(1, 2, 3, 4));
console.log(sum(5, 7, 3, 4, 10, 100));
function greet12(greeting) {
    var names = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        names[_i - 1] = arguments[_i];
    }
    names.forEach(function (name) {
        console.log("".concat(greeting, ", ").concat(name));
    });
}
greet12('Hello', 'Nikhil', 'Code with Technyks', 'Everyone');
