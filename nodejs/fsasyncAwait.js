const fs=require("fs/promises");
const path=require("path");

const fileName="asyncFile.txt";
const filePath=path.join(__dirname, fileName);


// const filePath1=__dirname;


//here is using promises
fs.promises
  .readdir(filePath1)
  .then((data)=> console.log(data))
  .catch((err)=> console.log(err));

//using async and await.
const readFolder=async()=>{
    try{
        const res=await fs.promises.readdir(filePath1);
        console.log(res);
    }catch(error){
        console.error(error);
    }
};
readFolder();


//write in file using async and await

const writeFileExample=async()=>{
    try {
        await fs.writeFile(filePath,"this is the initial Data", "utf-8");
        console.log("file created successfully!");
    } catch (error) {
        console.error(error);
    }
};
writeFileExample();

//read
const readFileExample=async()=>{
    try {
        const data= await fs.readwriteFile(filePath, "utf-8");
        console.log("data");
    } catch (error) {
        console.error(error);
    }
};
readFileExample();

//appendfile
const appendfileExample=async()=>{
    try {
        const data= await fs.appendfileExample(filePath,"\nThis is the updated data","utf-8");
        console.log("file created successfully");
    } catch (error) {
        console.error(error);
    }
};
appendfileExample();

//delete

const deleteFileExample=async()=>{
    try {
        await fs.unlink(filePath);
        console.log("file deleted successfully!");
    } catch (error) {
        console.error("Error delete=ing file: ", err.message);
    }
};
deleteFileExample();
