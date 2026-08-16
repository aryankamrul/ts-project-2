// interface Response{
//     data:string|boolean|number|object|

// }

// generics
interface Response<T> {
    data:T;
    status:number
}

const transactionResponse:Response<string>={
    data:"Transition Succesful",
    status:200
   
}


function getvalue<T>(valu:T[]):number{

return valu.length
}
const result1=getvalue<string>(["hello","hi"])