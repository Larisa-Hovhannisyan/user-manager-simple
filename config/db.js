const { MongoClient } = require("mongodb");

const URL = 'mongodb://127.0.0.1:27017';
const DB_NAME = 'usersDB';

let myDB;

module.exports = {
  connectDB: (cb) => {
    const client = new MongoClient(URL);
    client.connect()
      .then(() => {
        myDB = client.db(DB_NAME);
        cb();
      })
      .catch(err => console.error(err));
  },
  getDB: () => myDB
};
