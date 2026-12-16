// Higher Order Function

let greet = () => console.log("Hello World")

// HOF
let welcome = (func) => {
    console.log("Welcome")

    func();
}

welcome(greet)

let hello = () => {
    var add = (num1, num2) => num1 + num2
    return add
}

console.log(hello())
console.log(hello()(20, 30))

// hello() -> add
// add(20, 30)
// hello()(20, 30)



// Arrays
arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 9, 9]

console.log(arr)
console.log(arr[3])
console.log(arr.at(5))

arr.push(10)
console.log(arr)

arr.pop()
console.log(arr)

arr.shift()
console.log(arr)

arr.unshift(100)
console.log(arr)

arr.splice(0, 3)
console.log(arr)

console.log(arr.slice(0, 4))

let addFive = (num) => num + 5

console.log(arr)
arr = arr.map((ele) => addFive(ele))
console.log(arr)

arr = arr.filter((ele) => ele % 2 == 0)
console.log(arr)

let result = arr.find((ele) => ele % 2 == 0)
console.log(result)