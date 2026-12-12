const { log } = require('console')
const url = require('url')
const myUrl = new URL("https://www.example.com:8080/path/to/page?query=123#section2")

log(myUrl.hostname);
log(myUrl.pathname);
log(myUrl.search);
log(myUrl.hash);
log(myUrl.port);