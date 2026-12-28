import express from 'express';
import bp from 'body-parser';

const app = express();

app.listen(3000, ()=>{
    console.log("Server is running on 3000")
})