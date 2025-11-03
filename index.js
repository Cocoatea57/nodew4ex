const express = require('express')
const mongoose = require('mongoose')

const app = express()
app.use(express.json())

const dataB = async ()=>{
    try {
        await mongoose.connect('mongodb://localhost:27017')
        console.log('database connected successfully')
    } catch (error) {
        console.error('failed to connect')
    }
} 
dataB()


app.listen(3003,()=>{
    console.log('Backend Started successfully')
})