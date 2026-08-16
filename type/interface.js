"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mark = {
    name: "Mark",
    age: 34,
    isStudent: false
};
const bil = {
    name: "Bill",
    age: 35,
    isStudent: false
};
function printEmployee(employe) {
    console.log(employe.name);
}
printEmployee({ name: "kamal", age: 34, isStudent: false });
function printValue({ name, age, isStudent }) {
}
printValue((bil));
//# sourceMappingURL=interface.js.map