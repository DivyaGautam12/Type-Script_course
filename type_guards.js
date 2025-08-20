// type guards
// typeof
// instanceof
// custom type guard fn
function printID(id) {
    if (typeof id === 'string') {
        console.log("id is a string: ".concat(id));
    }
    else {
        console.log("id is a number: ".concat(id));
    }
}
var Dog1 = /** @class */ (function () {
    function Dog1() {
    }
    Dog1.prototype.bark = function () {
        console.log('Woof!');
    };
    return Dog1;
}());
var Cat1 = /** @class */ (function () {
    function Cat1() {
    }
    Cat1.prototype.meow = function () {
        console.log('Meow!');
    };
    return Cat1;
}());
function handlePet(pet) {
    if (pet instanceof Dog1) {
        pet.bark();
    }
    else {
        pet.meow();
    }
}
function isFish(pet) {
    return pet.swim !== undefined;
}
function move(pet) {
    if (isFish(pet)) {
        pet.swim();
    }
    else {
        pet.fly();
    }
}
function isString(value) {
    return typeof value === 'string';
}
function checkType(value) {
    if (isString(value)) {
        console.log('value is string');
    }
    else {
        console.log('value is number');
    }
}
checkType(10);
