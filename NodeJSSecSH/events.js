var EventEmitter = require('events')  //import the module
var obj = new EventEmitter() //create ocject of EventEmitter

// obj.addListener('marketOpen', (msg) => {
//     console.log(msg)
// })
// obj.emit('marketOpen', 'the market is open')


// obj.on('Weather', (msg) => {
//     console.log(msg)
// })
// obj.emit('Weather', 'The weather is changing')
// obj.emit('Weather', 'The weather is good')


// obj.once('Circus', (msg) => {
//     console.log(msg)
// })
// obj.emit('Circus', 'I circus is open')
// obj.emit('Circus', 'I circus is closed')   //when using once only the statement will be printed and not the second one


// console.log(obj.getMaxListeners())
// for(let i=0; i<9; i++){
//     obj.addListener('weather', (msg) => {
//         console.log(msg)
//     })
// }
// obj.emit('weather', 'The maximum listner is 10')


// obj.setMaxListeners(20);


// var fun1 = () => {
//     console.log("Today is a good day")
// }
// var fun2 = () => {
//     console.log("Just another day")
// }

// obj.addListener('marketOpen', fun1)   //callback
// obj.addListener('marketOpen', fun2)
// obj.emit('marketOpen')


// obj.removeListener('marketOpen',fun1)
// obj.emit('marketOpen')

// obj.removeAllListeners('marketOpen')

