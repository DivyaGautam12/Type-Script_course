var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.greet = function () {
        return "Hello, my name is ".concat(this.name, ", and I'm ").concat(this.age, " yrs old");
    };
    return Person;
}());
var new_person = new Person('Diya', 19);
console.log(new_person.greet());
console.log(new_person.name);
/*
access modifiers (public, private, protected)

public: Accessible from anywhere. This is the default if no modifier is specified.
private: Accessible only within the class.
protected: Accessible within the class and its subclasses.
*/
var Car1 = /** @class */ (function () {
    function Car1(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Car1.prototype.getModel = function () {
        return this.model;
    };
    return Car1;
}());
var newCar = new Car1('Tesla', 'Model 10', 2024);
console.log(newCar.getModel());
// console.log(newCar.model);
// inheritance
var Animal = /** @class */ (function () {
    function Animal(name) {
        this.name = name;
    }
    Animal.prototype.makeSound = function () {
        console.log('Some generic sound...');
    };
    return Animal;
}());
var Dog = /** @class */ (function (_super) {
    __extends(Dog, _super);
    function Dog(name) {
        return _super.call(this, name) || this;
    }
    return Dog;
}(Animal));
var dog = new Dog('Puppy');
dog.makeSound();
// Abstract class
var Shape = /** @class */ (function () {
    function Shape() {
    }
    Shape.prototype.printArea = function () {
        console.log("The area is ".concat(this.getArea()));
    };
    return Shape;
}());
var Rectangle = /** @class */ (function (_super) {
    __extends(Rectangle, _super);
    function Rectangle(width, height) {
        var _this = _super.call(this) || this;
        _this.width = width;
        _this.height = height;
        return _this;
    }
    Rectangle.prototype.getArea = function () {
        return this.width * this.height;
    };
    return Rectangle;
}(Shape));
var rect = new Rectangle(5, 10);
rect.printArea();
// setters & getters
var Circle = /** @class */ (function () {
    function Circle(radius) {
        this._radius = radius;
    }
    Object.defineProperty(Circle.prototype, "radius", {
        get: function () {
            return this._radius;
        },
        set: function (value) {
            if (value <= 0) {
                throw new Error('Radius must be positive');
            }
            this._radius = value;
        },
        enumerable: false,
        configurable: true
    });
    return Circle;
}());
var circle = new Circle(10);
console.log(circle.radius);
circle.radius = 12;
console.log(circle.radius);
// circle.radius = -5;
// console.log(circle.radius);
circle.strlength = 2;
console.log(circle.strlength); // Non-null assertion
