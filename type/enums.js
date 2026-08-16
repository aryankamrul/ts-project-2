"use strict";
// enum Day{
//     Monday,
//     Tuesday,
//     Wednesday,
//     Thirsday,
//     Friday,
//     Saturday,
//     Sunday
// }
// console.log(Day.Thirsday)
Object.defineProperty(exports, "__esModule", { value: true });
// enum Roles{
//     Admin="Admin"
// }
// console.log(Roles.Admin)
// const nandu={
//     name:"chandu",
//     role:Roles.Admin
// }
// console.log(nandu)
var Role;
(function (Role) {
    Role["Admin"] = "admin";
    Role["Editor"] = "editor";
    Role["User"] = "user";
    Role["Guest"] = "guest";
})(Role || (Role = {}));
function showStatue(status) {
    console.log(status);
}
showStatue(Role.Guest);
//# sourceMappingURL=enums.js.map