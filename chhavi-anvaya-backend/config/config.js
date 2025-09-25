// const dotenv = require("dotenv");
// dotenv.config(); // Loads environment variables from the .env file

// module.exports = {
//   development: {
//     username: process.env.PG_USER,
//     password: process.env.PG_PASSWORD,
//     database: process.env.PG_DATABASE,
//     host: process.env.PG_HOST,
//     dialect: "postgres",
//     port: process.env.PG_PORT,
//   },

//   production: {
//     username: process.env.PG_USER,
//     password: process.env.PG_PASSWORD,
//     database: process.env.PG_DATABASE,
//     host: process.env.PG_HOST,
//     dialect: "postgres",
//     port: process.env.PG_PORT,
//   },
// };


const dotenv = require("dotenv");
dotenv.config(); // Loads environment variables from the .env file

// Debug log (remove after testing)
console.log("🔑 Loaded DB Config:", {
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD ? "****" : "NOT SET",
  database: process.env.PG_DATABASE,
  host: process.env.PG_HOST,
  port: process.env.PG_PORT,
});

module.exports = {
  development: {
    username: process.env.PG_USER || "postgres",
    password: String(process.env.PG_PASSWORD || ""), // force to string
    database: process.env.PG_DATABASE || "postgres",
    host: process.env.PG_HOST || "localhost",
    dialect: "postgres",
    port: process.env.PG_PORT || 5432,
  },

  production: {
    username: process.env.PG_USER || "postgres",
    password: String(process.env.PG_PASSWORD || ""),
    database: process.env.PG_DATABASE || "postgres",
    host: process.env.PG_HOST || "localhost",
    dialect: "postgres",
    port: process.env.PG_PORT || 5432,
  },
};

