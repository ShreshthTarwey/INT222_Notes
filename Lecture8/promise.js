// const getData = new Promise((resolve, reject)=>{
//     setTimeout(()=>resolve("Data recived"),8000)
// })
// getData.then(msg => console.log(msg))


const myPromise = new Promise((resolve, reject)=>{
    let success = true;
    if(success){
        resolve("Process is Successful")
    }
    else{
        reject("Process failed")
    }
})

myPromise.then(msg => console.log(msg))
myPromise.catch(msg => console.error(msg))