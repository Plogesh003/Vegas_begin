function even(num){
    return num %2===0;
}
function checknumber(num){
    if(even(num)){
        console.log("Even");
    }
    else{
        console.log("Odd");
    }
}
checknumber(8);