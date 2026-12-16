console.log("Hello, world");
document.write("Hello, world");
//types of funtion declaration
//1
function add(a,b){
    return a+b;
}
console.log(add(1,4));

//2
var help=function(){
    console.log("This is a helper function.");
}
help();

//3
var multiply=(a,b)=> a*b;
console.log(multiply(2,3));