const express = require("express");
const cors = require("cors");
require("dotenv").config();
// const fs = require("fs");
const { MongoClient, ServerApiVersion } = require("mongodb");
const app = express();
const port = process.env.PORT || 3000;

// add middleware
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.cdz9cop.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();

    const usersCollection = client.db("usersInfo").collection("users");
    const tasksCollection = client.db("usersInfo").collection("tasks");

    // addTask data
    app.post("/tasks", async (req, res) => {
      const newTask = req.body;
      console.log(newTask);
      const result = await tasksCollection.insertOne(newTask);
      res.send(result);
    });
    
//get data for my-posted
    app.get('/tasks', async(req,res)=>{
      const result = await tasksCollection.find().toArray();
      console.log(result)
      res.send(result)
    })

    //users data
    app.post("/users", async (req, res) => {
      const newUser = req.body;
      console.log(newUser);
      const result = await usersCollection.insertOne(newUser);
      res.send(result);
    });




    app.get("/tasks/featured", async (req, res) => {
      try {
        const tasks = await tasksCollection
          .find({})
          .sort({ date: 1 })
          .limit(6)
          .toArray();
        res.send(tasks);
      } catch (error) {
        res.status(500).send({ message: "Error fetching featured tasks" });
      }
    });

    
    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send(" freelance-task-marketplace-server is getting ready");
});
app.listen(port, () => {
  console.log(` freelance-task-marketplace-server, ${port}`);
});
