
// const Eventemitter = require('events')
// const emitter = new Eventemitter()
// emitter.on('greet', () => {
//     console.log("hello js")
// })
// emitter.emit('greet');



const Eventemitter = require('events')
const emitter = new Eventemitter()
emitter.on('start', () => {
    console.log('The process has started')
})
emitter.emit('start')