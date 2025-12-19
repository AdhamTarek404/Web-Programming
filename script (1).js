document.writeln("Hello my friend from js file")

// let a = ["a",12,false];
// let t = [[1,"w",2],["q",3,12]]

document.writeln(2=="2")
document.writeln(2 === "2")
let t = 19;
if (t >= 100){
    document.writeln("nice");
}else if(t<100 && t>= 60){
    document.writeln("not that nice")
}else if (t<60 && t>=30){
    document.writeln("meh.. nice")
}else{
    document.writeln("not nice ;(")
}

// let temp;
// var state;
// if (temp>= 100){
//     state = "boiling"
// }else{
//     state="not boiling"
// }

// var state = (temp>=100)?"boiling": "not boiling"; 

let day = 2;
switch (day){
    case 1:
        document.writeln("sunday")
        break;
    case 2:
        document.writeln("monday")
        break;
    case 3:
        document.writeln("tuesday")
        break;
    default:
        document.writeln("none")
    
}

for (var c=1; c<5; c++){
    document.writeln(c);
    // c++
}
document.writeln("=====")
var i=1
while(i<9){
    document.writeln(i);
    i++;
}

// do{
//    document.writeln(i);
//    i++; 
// }while{}

function hello(){
    console.log("hello")
    let r = 2
}
// console.log(r)
hello()

function sum(n1, n2){
    var result = n1 + n2
    console.log("result")
}
console.log(sum())

function multiply(num1, num2){
    var result = num1 * num2
    return result
}
console.log(multiply(2,4))

var y = () => {
    console.log("this is Y")
}
y()
function callAnotherFn(anotherFn){
    console.log("the is the a call to another function")
    anotherFn()
}
callAnotherFn(function(){
    console.log("this is another function ")
})

var arr = [100, 200, 400, 500, "name", "major"]

console.log(arr[4])
arr[5] = "wow"
console.log(arr[5])

// arr.pop()
arr.push(40,50)
console.log(arr)
arr.splice(4,1,"string")
// arr.splice(4,0,"string")
console.log(arr)
//~<0_0>~//
//arr.shift() //remove first element
console.log(arr)
console.log(arr.indexOf("string"))//lastIndexOf() last repeated value

var miniArr = arr.slice(2,5)
console.log(miniArr)

arr.concat(miniArr)
console.log(arr)
////////////////////////////////////////////////////////////////
let arr1 = [1,2,3]
let arr2 = [7,8,9]

let newArr = arr1.concat(arr2)
console.log(newArr)

let arrstr = ["welcome","ali","and","sara"]
let str = arrstr.join(" ")
console.log(str)

// for(var i=0;i<arrstr.length;i++){
//     console.log(arrstr[i])
// }

// arrstr.forEach(function(element){
//     console.log(element)
// })

// for(var element of arrstr){
//     console.log(element)
// }

// console.log(arrstr.sort())

// console.log(newArr.sort((a,b)=>b-a)) decending

var obj1 = document.getElementById("h3")
console.log(obj1)

// there is by class and by tag and by query selector

// obj1.innerHTML = "first <img src='pic.jpg' width=60px>"

// var obj6 = document.getElementsByTagName("input")[0]
// // obj6.setAttribute("placeholde","name")
// obj5.style.background = "white"

// let element1=document.createElement("div")
// let text=document.createElement("text")
// element1.appendChild(text)
// document.body.appendChild(element1)

// var obj8 = document.getElementsByTagName("")
//////////////////////////////////////////////////////////////////////////
let person = {
    name: "ali",
    age : "25",
    hello : function(){
        console.log("Hello "+ this.name)
    }
}
console.log(person.name)
person.name = "Adham"
console.log(person.name)
person.major = "Cyber"
console.log(person)
delete person.age
console.log(person)
console.log(Object.keys(person))
console.log(Object.values(person))
console.log(Object.entries(person))
person.hello()

let person1 = {}
Object.assign(person1,person,{job : "engineer"})
console.log(person1)


for (var key in person1){
    console.log(key+ " the value is "+person1[key])
}

// function person(name,age,major){
//     this.name = name
//     this.age = age
//     this.major = major
// }
// // object
// let p1 = new person("adham",19,"cyber")
// // console.log(p1.name)
// let p2 = new person("ahmed",90,"dead")

// let arr = new Array("ad",20,"cs")
// console.log(Array.prototype)
function animal(name){
    this.name = name
}
animal.prototype.speak = function(){
    console.log(this.name + " makes a sound")
}
console.log(animal.prototype)

function Dog(name){
    animal.call(this.name)
}

Dog.prototype = Object.create(animal.prototype)

let d = new Dog("max")
// console.log(d.speak)

class animal1{
    constructor(name){
        this.name = name
    }
}

class Dog1 extends animal1{
    constructor(name,type){
        super(name)
        this.type=type
    }
}

// let d1 = new Dog1("puppy","dog type")

let str1 = JSON.stringify(person1)
console.log(str1)
let obj2 = JSON.parse(str1)
console.log(obj)