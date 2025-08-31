//Modules -Encapsulated Code(only share minimum)
//commonJS,every file is a module(by default)

const sayHi=(name)=>{
    console.log(`Hello ${name}`)
}

module.exports=sayHi;
