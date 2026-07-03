const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = process.env.MONGODB_URI;


const app = express();

const PORT = process.env.PORT ;

app.use(cors());
app.use(express.json());

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    // database make

    const db = client.db("wonderlust");
    // Collection make
    const destinationCollection = db.collection("users");

    // get api for destination

    app.get('/destination', async (req, res) => {

      const result = await destinationCollection.find().toArray();
      res.send(result);

    })

    // post api for destination

    app.post('/destination',async (req, res)=>{
        const destinationData = req.body;

        console.log(destinationData);

       const result = await destinationCollection.insertOne(destinationData);
       res.send(result);
    })

// for details page

app.get('/destination/:id', async (req, res) => {
  const {id} = req.params;
  const query = { _id: new ObjectId(id) };
  const result = await destinationCollection.findOne(query);
  res.json(result);
})

// for edit

app.patch('/destination/:id', async (req, res) => {
  const {id} = req.params;
  const updateData = req.body; 

  const result = await destinationCollection.updateOne(
    { _id: new ObjectId(id) },
    { $set: updateData }
  );
  res.json(result);
});

// delete api
app.delete('/destination/:id', async (req, res) => {
  const {id} = req.params;
  const query = { _id: new ObjectId(id) };
  const result = await destinationCollection.deleteOne(query);
  res.json(result);
});




    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);



app.get('/', (req, res) => {
  res.send('Hello, World!');
});




app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});