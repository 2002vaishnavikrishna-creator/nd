const { error } = require('console');
const fs=require('fs');
 //writing a file asynchronously:
const content="Some content";
//  fs.writeFile('example.txt',content,'utf8',(err)=>
// {
//     if(err){
//         console.error(err);
//         return;
        
//     }
//     console.log("File has been saved.");
    
// });

// fs.readFile("example.txt",'utf8',(err,data)=>
// {
//     if(err){
//        console.error(err);
//          return;
        
//      }
//      console.log(data);
    
// });
fs.mkdir('new_directory',(err)=>{
    if (err) {
        console.error(err);
        return;
        
    }
    console.log("Directory created successfully");
    
});
