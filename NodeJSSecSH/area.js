// create a local module that is calculating area of a room, use multiple functions in it 

function getLength(length){
    return length;
}
function getBreadth(breadth){
    return breadth;
}

function area(length, breadth){
    return length * breadth;
}

module.exports = {getLength, getBreadth, area}