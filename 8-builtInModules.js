const {readFileSync,writeFileSync,readFile,writeFile}=require('fs');
const path=require("path")

console.log('Start')

const first=readFileSync(path.join(__dirname,'content','first.txt'),'utf-8');
const second=readFileSync(path.join(__dirname,'content','second.txt'),'utf-8');

writeFileSync(path.join(__dirname,'content','result-sync.txt'),`Here is the result : ${first}, ${second}`,{flag:'a'});

console.log('Done');

console.log("Starting with the next one")
