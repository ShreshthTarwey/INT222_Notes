var EventEmitter = require('events')
var obj = new EventEmitter()

// obj.setMaxListeners(20);

// obj.addListener('marketOpen', (msg) =>{
//     console.log(msg)
// })

// for (let i = 0; i < 15; i++) {
//   obj.on('marketOpen', (msg) => {
//     console.log(`Listener ${i}: ${msg}`);
//   });
// }

// // emit AFTER adding all listeners
// obj.emit('marketOpen', "The market is open")


var fun1 = ()=>{
    console.log("Today is a good day")
}

var fun2 =() =>{
    console.log("Just Another day")
}

obj.addListener("marketOpen", fun1)

obj.addListener("marketOpen", fun2)

obj.emit("marketOpen")

obj.removeListener("marketOpen", fun1)

obj.emit('marketOpen')

obj.removeAllListeners('marketOpen')