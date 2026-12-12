async function fetchData() {
    const result = await new Promise(resolve=> {
        setTimeout(()=> resolve("Data loader"),2000)
    })
    console.log(result)
}
fetchData() 