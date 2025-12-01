/*
const http = require('http');
const url = require('url');

const port = 3000;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  
  if (parsedUrl.pathname === '/' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Welcome to Node.js API!' }));
  } else if (parsedUrl.pathname === '/greet' && req.method === 'GET') {
    const name = parsedUrl.query.name || 'Guest';
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: `Hello, ${name}!` }));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});


server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});
*/

/*
let a=[1,2,3,4,5,6]
a.push(7)
console.log(a);
a.pop(7)
console.log(a);

const bro= document.getElem(entById("bro");
console.log(bro).textContent="hello bro";
*/


function walkdog()
{
  return new Promise((resolve,reject) =>{
    setTimeout(()=>{
      const dogwalk=true;
      if(dogwalk){
        resolve("yiugfufwbgbrvb");
      }
      else{
        reject("dusguiufbueiu");
      }
    } , 1500);
  });
}


async function doBro(){
  try{
    const result = await walkdog();
    console.log(result);
  }
  catch{
    console.log("staryrghdgg");

    await walkdog();

    console.log("all chores are done");
  }
}
