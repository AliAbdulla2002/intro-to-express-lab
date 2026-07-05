// Import Express
const express = require('express')
const morgan = require('morgan')

// Create an Express app
const app = express()

app.use(morgan('dev'))


app.get('/test', function(req, res){

    console.log('Hello')
    res.send(`<h1>Hello world, I'm Ali</h1>`)
})


app.get('/greetings/:names', function(req,res){
    res.send(`Hello there, ${req.params.names}`)

})


app.get(`/roll/:id`, function(req,res){

    let num = req.params.id
    if( num >= 0 ){
        res.send(`The number is = ${Math.floor(Math.random() * num )}`)
    } else {
        res.send(`"You must specify a number."`)
    }
})


const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

app.get(`/collectibles/:index`,function(req,res){

    const item = collectibles[req.params.index]

    if (!item){
        return res.send(`This item is not yet in stock. Check back soon!`)
    } else {
        res.send(`<h1>So, you want the ${item.name} for ${item.price}, it can be yours!</h1>`)
    }


})



app.listen(3000, function(){
    console.log('Listening on port 3000')
})