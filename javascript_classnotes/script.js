

// var j;
console.log(j)


var name = "Deva"
console.log(name)

let age = 19
console.log(age)

var cond = false;
console.log(cond)

console.log(typeof(name), typeof(age), typeof(cond))

var value;
console.log(value, typeof(value))

value = null;
console.log(value, typeof(value))

arr = [1, 2, 3]
console.log(arr, typeof(arr))

obj = {
    age : 19, 
    name : "Ramu",
    college : "VIT"
}
console.log(obj, typeof(obj))
console.log(obj.age, obj.name, obj.college)

const pi = 3.14;
console.log(pi)
// pi = 456 Error

let value1 = "3.14"
let value2 = 3.14

console.log(value1 == value2)
console.log(value1 === value2)

for (let i = 0; i < 5; i += 1) {
    console.log(i);
}

// console.log(i) Error i is not defined as let is local scope

for (var j = 0; j < 3; j += 1) {
    console.log(j);
}

console.log(j)

arr = [10, 20, 30, 40, 50]
for (let ele of arr) {
    console.log(ele)
}

for (var key in obj) {
    console.log(key, obj[key])
}
console.log(obj.age, obj['age'])


// Functions
function greet() {
    console.log("Hello !!!");
}

greet();

var welcome = function() {
    console.log("Welcome !!");
}

welcome()

// var hello = () => console.log("HIII Hello ")
// hello()

var hello = (name) => console.log("HIII Hello ", name)
hello()
hello("Deva")
console.log(hello("Kushal"))

var findMajority = (arr) => {
    majority = arr[0]
    count = 1

    for (let i = 1; i < arr.length; i += 1) {
        if (majority == arr[i])
            count += 1
        else    
            count -= 1

        if (count == 0) {
            majority = arr[i]
            count = 1
        }
    }

    count = 0
    for (const ele of arr) {
        if (ele == majority)
            count += 1
    }

    return count > arr.length / 2 ? majority : -1
}

console.log(findMajority([1, 2, 3, 3]))

