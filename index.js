// console.log("Hi")
// const data=require("fs")
// data.writeFileSync("abc.txt","Hello How are you?")
// const readdata=data.readFileSync("abc.txt","utf-8")
// console.log(readdata)




// const data=require("fs")
// data.writeFileSync("xyz.txt","hello")
// console.log(data.readFileSync("xyz.txt","utf-8"))

// const data=require("os")
// console.log(data.platform())

// const data=require("chalk")
// console.log(data.green("Hello"))
// console.log(data.bgBlue("Hello"))

const data=require("fs")
data.writeFileSync("Hello.txt","Hello Nodejs")
data.appendFileSync("Hello.txt","This is another text")
console.log(data.readFileSync("Hello.txt","utf-8"))
