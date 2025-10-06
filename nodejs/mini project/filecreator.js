import readline from 'readline'
import fs from 'fs'

// imp in package.json mai type module.

const rl=readline.createInterface({
    input:Process.stdin,
    output: process.stdout
})

const fileCreation=()=>{
    rl.question('Enter your filename: ',(filename)=>{
        rl.question('Enter the content for your file: ',(content)=>{
            fs.writeFile(`${filename}.txt`, content, (err)=>{
                if(err){
                    console.error(`Error weiting the file:,${err.message}`);
                }else{
                    console.log(`File"${filename}.txt" created successfullu=y!`);
                }
                rl.close();
            })
        })

    })
}

fileCreation();
