// const getData = new Promise((resolved, reject) => {
//     setTimeout(() => resolved("Data received"),2000)
// })

// getData.then(msg => console.log(msg))


const myPromise = new Promise((resolve, reject) => {
    if (success) {
        resolve("Process is successfull")
    } 
    else{
        reject("Process failed")
    }
})

myPromise.then(result => concole.log(result))
myPromise.catch(result => concole.error(error))
