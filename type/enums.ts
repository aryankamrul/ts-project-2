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

// enum Roles{
//     Admin="Admin"
// }
// console.log(Roles.Admin)
// const nandu={
//     name:"chandu",
//     role:Roles.Admin
// }
// console.log(nandu)

enum Role{
 Admin="admin",
 Editor="editor",
 User="user",
 Guest="guest"
}
function showStatue(status:Role):void{
    console.log(status)
}
showStatue(Role.Guest)