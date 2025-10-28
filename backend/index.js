import express from 'express'
const app  = express()

app.get('/',(req,res)=>{
 res.send('Server is ready')
})

const port = process.env.PORT || 5000 
//check env first - if no port then -> 5000

app.get('/api/jokes',(req,res)=>{
  const jokes = [
    {
      id:1,
      joke: "Why don't scientists trust atoms? Because they make up everything!"
    },
    {
      id:2,
      joke: "Why did the math book look sad? Because it had too many problems.",
    },
    {
      id:3,
      joke: "Why do we tell actors to 'break a leg?' Because every play has a cast.",
    }
  ]
  res.send(jokes)
})

app.listen(port,() => {
  console.log(`Serve at http://localhost:${port}`)
})