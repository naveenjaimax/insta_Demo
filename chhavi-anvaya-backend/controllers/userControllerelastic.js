const client = require("../config/elasticClient");

// ✅ Test connection
const pingElastic = async (req, res) => {
  try {
    await client.ping();
    res.json({ success: true, message: "Elasticsearch connected" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ✅ Index (insert) a new user
const createUser = async (req, res) => {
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
};

// ✅ Search users by username
const searchUsers = async (req, res) => {
  try {
    const query = req.query.q;

    const result = await client.search({
      index: "users",
      query: { match: { username: query } },
    });

    res.json({
      success: true,
      hits: result.hits.hits.map((hit) => hit._source),
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  pingElastic,
  createUser,
  searchUsers,
};
