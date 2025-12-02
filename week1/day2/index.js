import http from 'http'
import moment from 'moment';
import { A } from './hello.js';


const server = http
.createServer((req, res) => {
    const url = req.url
    res.statusCode = 200
    res.setHeader('Content-Type', 'application/json');

    switch (url) {
        case '/1':
            res.write(JSON.stringify({ name: "ucup", class: A }))
            break;
        case '/2':
            res.write(JSON.stringify({ name: 'zidan', class: A }))
            break;
        case '/3':
            res.write(JSON.stringify({ name: 'Irgi' , class: A}))
            break;
        case '/4':
            res.write(JSON.stringify({ name: 'Fairuz', class: A}))
            break;
        case '/5':
            res.write(JSON.stringify({ name: 'Hariz', class: A}))
            break;
        case '/6':
            res.write(JSON.stringify({ name: 'Thoriq', class: A}))
            break;
        case '/7':
            res.write(JSON.stringify({ name: 'Rizki', class: A}))
            break;
        case '/8':
            res.write(JSON.stringify({ name: 'Kahfi', class: A}))
            break;
        case '/9':
            res.write(JSON.stringify({ name: 'Xena', class: A}))
            break;
        case '/10':
            res.write(JSON.stringify({ name: 'Tsaqif', class: A}))
            break;
        default:
           res.statusCode = 404
         res.write(JSON.stringify({ error: 'Route tidak ditemukan' }))
    }
    res.end()
})


const hostname = "127.0.0.1"
const port = 3000
server.listen(port, hostname, () => {
    console.log(`server running at ${hostname}:${port} on ${moment().calendar()}`),
    console.log(`Succes`)   
})