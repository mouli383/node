const names=require('./3-modules')
const sayHi=require('./5-utils')
require('./6-generade')

console.log(names)

sayHi(names.john)
sayHi(names.peter)

// sayHi();