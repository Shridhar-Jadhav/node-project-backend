import mysql from "mysql2";

export const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "innovationdb",
});

// export const db = mysql.createConnection({
//   host: "localhost",
//   user: "innovationdb",
//   password: "dfnsdjkn35465W#dfa5",
//   database: "innovationdb",
// });

db.connect((err) => {
  if (err) console.log("MySQL Connection Error:", err);
  else console.log("MySQL Connected Successfully!");
});
