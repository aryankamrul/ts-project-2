interface User{
    name:string;
    age:number;
    isStudent:boolean
    salary?:number

}
const mark:User={
    name:"Mark",
    age:34,
    isStudent:false
}
const bil:User={
    name:"Bill",
    age:35,
    isStudent:false
}

function printEmployee(employe:User):void{
    console.log(employe.name)
}
printEmployee({name:"kamal",age:34,isStudent:false})


function printValue({name,age,isStudent}:User){

}
printValue((bil))