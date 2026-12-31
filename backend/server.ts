import express from 'express';
import 'dotenv/config'
import { default as pool, connectDB } from './src/config/database';

const app = express();

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const startServer = async () => {
    try{
        await connectDB();
        
        app.listen(process.env.PORT || 3000, ()=>{
            console.log("Server in running on port 3000")
        })
    }
    catch(err){
        await pool.end();
        process.exit(1);
    }
}
startServer()