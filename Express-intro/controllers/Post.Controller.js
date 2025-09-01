import fs from "fs";

export const get_users = async (req, res) => {
  fs.readFile("./db.json", "utf8", (err, jsonString) => {
    if (err) {
      console.log("File read failed:", err);
      return res.status(500).send("Internal Server Error");
    }
    const users = JSON.parse(jsonString);
    res.render("home", { users });
  });
};

export const add_user = async (req, res) => {
  if (req.method === "GET") {
    return res.render("add");
  }
  
  if (req.method === "POST") {
    fs.readFile("./db.json", "utf8", (err, jsonString) => {
      if (err) {
        console.log("File read failed:", err);
        return res.status(500).send("Internal Server Error");
      }

      const users = JSON.parse(jsonString);
      const { name, surname } = req.body;

      const newUser = {
        name: name,
        surname: surname,
      };

      users.push(newUser);

      fs.writeFile("./db.json", JSON.stringify(users), (err) => {
        if (err) {
          console.log("File write failed:", err);
          return res.status(500).send("Internal Server Error");
        }

        res.redirect("/");
      });
    });
  }
};
