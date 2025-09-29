const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
dotenv.config()

const app = express()
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());


const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@clusterdatabase.es3rxue.mongodb.net/?retryWrites=true&w=majority&appName=ClusterDatabase`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {

    await client.connect();
    const clubCollection = client.db('club').collection('clubs')

    app.post('/clubs', async (req, res) => {
      try {
        const newClub = req.body;
        const result = await clubCollection.insertOne(newClub);
        res.send(result);
      } catch (error) {
        console.error("Error inserting club:", error);
        res.status(500).send({ error: "Failed to add club" });
      }
    });

    //  first 1
    app.get('/clubs', async (req, res) => {
      const category = req.query.category
      let query = {}
      if (category && category !== 'null') query = { category }

      const result = await clubCollection.find(query).toArray()
      res.send(result)
    })

    app.get('/club/:id', async (req, res) => {
      const id = req.params.id
      const query = { _id: new ObjectId(id) }
      const result = await clubCollection.findOne(query)
      res.send(result)
    })

    // Connect the client to the server	(optional starting in v4.7)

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
  res.send('Server is running...');
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});


