// npm i drizzle-kit
require("dotenv/config");
const { defineConfig } = require("drizzle-kit");

const config = defineConfig({
  dialect: "postgresql",
  out: "./drizzle",
  schema: "./drizzle/schema.js",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});

module.exports = config;

// npm install pg
// npm i drizzle-kit
// npx drizzle-kit push //read this config file
// npx drizzle-kit studio
