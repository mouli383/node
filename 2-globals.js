

//globals -no window

//__dirname : C:\Users\ACIAGO\Desktop\Master Folder\Exp&Nd_JS\new
//__filename : C:\Users\ACIAGO\Desktop\Master Folder\Exp&Nd_JS\new\app.js
//require : function to use modules (CommonJS)
//module:info about current module
//process:info about the current process

console.log(__dirname)
console.log(__filename)
// console.log(require)
// console.log(module)
// console.log(process)

setInterval(() => {
    console.log('Hello from setInterval')
}, 1000)