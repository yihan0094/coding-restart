function greetUser(name){
    console.log("Hello " + name)
}

greetUser("Nicholas")
greetUser("Developer")

function addNumber(a,b){
    return a + b
}

let result = addNumber(10, 5)

console.log("Result: ", result)

//Challenge 
//Create a function that calculates BMI

function calculateBMI(weight, height){
    return weight / (height * height)
}

 let BMI = calculateBMI(70, 1.7)

 console.log("BMI: ", BMI)