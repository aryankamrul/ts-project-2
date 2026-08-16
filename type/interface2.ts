
type userRole="Admin"|"User"|"Moderator"|"Guest"
interface User{
    name:string
    role:userRole;
    email:string
}

interface Admin extends User{
    permissions:string[]
}
interface Moderator extends User{
    moderatedSections:string[]
}
const bigBoss:Admin={
    name:"kamrul",
    role:"Admin",
    email:"hello232@gmail.com",
    permissions:["mango","apple"]
}