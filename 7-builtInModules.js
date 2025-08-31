//built-in modules
//od,path,fs,http

const os=require('os');
const path=require('path');
const fs=require('fs');
const http=require('http');

console.log(os.platform(),os.homedir())
//info about current user
console.log(os.userInfo());

//method returns the system uptime in seconds
console.log(os.uptime());

const currentOS={
    name:os.type(),
    release:os.release(),
    totalMem:os.totalmem(),
    freeMem:os.freemem(),
}

console.log(currentOS)

console.log(path.sep)
console.log(path.join('/content','subfolder','test.txt'))
console.log(path.basename('/content/subfolder/test.txt'))
console.log(path.resolve(__dirname,'content','subfolder','test.txt'))

const {readFileSync,writeFileSync}=require('fs');

const first=readFileSync('./content/first.txt','utf-8');
const second=readFileSync('./content/second.txt','utf-8');

console.log(first,second);

writeFileSync('./content/result-sync.txt',`Here is the result : ${first}, ${second}`,{flag:'a'});

const {readFile,writeFile} =require('fs');

readFile(path.join(__dirname,'content','first.txt'),'utf-8',(err,data)=>{
    if(err){
        console.log(err);
        return;
    }
    // console.log(data);
    const first=data;
    readFile(path.join(__dirname,'content','second.txt'),'utf-8',(err,data)=>{
        if(err){
            console.log(err);
            return;
        }
        const second=data;
        writeFile(path.join(__dirname,'content','result-async.txt'),`Here is the result : ${first}, ${second}`,(err)=>{
            if(err){
                console.log(err);
                return;
            }
            console.log(`Here is the result : ${first}, ${second}`);
        })
    })
}) //callback hell


