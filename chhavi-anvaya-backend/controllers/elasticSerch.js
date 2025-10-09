
import { Client } from "@elastic/elasticsearch";

// ✅ Connect to Elasticsearch Cloud
const client = new Client({
  node: process.env.ELASTIC_URL,
  auth: {
    apiKey: process.env.ELASTIC_API_KEY,
  },
});

// ✅ Test ES connection
app.get("/ping", async (req, res) => {
  try {
    const ping = await client.ping();
    res.json({ success: true, message: "Elasticsearch connected", ping });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ✅ Index a new user (like Instagram signup)
app.post("/users", async (req, res) => {
  try {
    const { id, username, bio, followers } = req.body;

    const response = await client.index({
      index: "users",
      id: id,
      document: { username, bio, followers },
    });

    res.json({ success: true, response });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ✅ Search users by username
app.get("/search", async (req, res) => {
  try {
    const query = req.query.q;

    const result = await client.search({
      index: "users",
      query: {
        match: { username: query },
      },
    });

    res.json({
      success: true,
      hits: result.hits.hits.map((hit) => hit._source),
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});