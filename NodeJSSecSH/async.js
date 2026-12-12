async function fetchData() {
    const result = await new Promise(resolve => {
        setTimeout(() => resolve("data loader"), 2000)
    })
    console.log(result);
    
}
fetchData() 