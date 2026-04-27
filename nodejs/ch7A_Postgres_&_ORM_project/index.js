require("dotenv/config");
const db = require("./db");
const { userTable } = require("./drizzle/schema");

async function getAllUsers() {
  const users = await db.select().from(userTable);
  console.log(`Users in DB:`, users);
  return users;
}

async function createUser({ id, name, email }) {
  await db
    .insert(userTable)
    .values({
      id,
      name,
      email,
    })
    .onConflictDoNothing({ target: userTable.id });
}

getAllUsers();
createUser({ id: 1, name: "ritika", email: "rg@gmail.com" });
createUser({ id: 2, name: "parkhee", email: "ps@gmail.com" });
getAllUsers();

// npm i dotenv
