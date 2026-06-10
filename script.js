`use strict`;

class First {
    static hello() {
        console.log("Привет я метод родителя!");
    }
}

class Second extends First {
    static hello() {
        First.hello();
        console.log("А я наследуемый метод!");
    }
}

// console.log(First.hello());
console.log(Second.hello());
