function fetchData(){
    return new Promise((resolve,reject) => {
        let success = true;
        setTimeout(()=>{
            if(success) resolve("Data is received")
                else reject("Error detected")
        }, 2000)
    })
}

async function getData(params) {
    try{
        const data = await fetchData();
        console.log(data);
    }
    catch (error){
        console.log(error);
    }
}

getData();