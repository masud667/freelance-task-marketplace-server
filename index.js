 const express = require('express');
 const cors = require('cors');
 const app = express();
 const port = process.env.PORT || 3000;

// add middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res)=>{
    res.send(' freelance-task-marketplace-server is getting ready')
})
app.listen(port , ()=>{
    console.log(` freelance-task-marketplace-server, ${port}`)
})