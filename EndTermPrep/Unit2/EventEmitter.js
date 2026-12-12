const EventEmitter = require('events');

const smartHome = new EventEmitter();

smartHome.on('doorOpen', ()=>{
    console.log("警 Alarm Ringing! Door Opened!");
});

smartHome.on('lightOn', (roomName, color)=>{
    console.log(`Lights int ${roomName} and ${color}`);
});

function notification(){
    console.log("Sending notification to phone...");
}

smartHome.setMaxListeners(1);
smartHome.addListener('doorOpen', notification);
// smartHome.removeListener('doorOpen', notification);

smartHome.emit('doorOpen');

