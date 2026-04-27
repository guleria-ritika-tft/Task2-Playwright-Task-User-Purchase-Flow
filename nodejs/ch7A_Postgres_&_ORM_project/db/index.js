// connecting ORM(DRIZZLE) TO POSTGRES db
// this connection is used when you want to sent the data to db or receive it

const { drizzle } = require("drizzle-orm/node-postgres");

// postgres://<username>:<password>@<host>:<port>/<db_name>
// const db = drizzle("postgres://postgres:admin@localhost:5432/mydb");
const db = drizzle(process.env.DATABASE_URL);

module.exports = db;
