const express = require("express");
const path = require("path");

const mongoose = require("mongoose");
const { type } = require("os");
//connections
mongoose
  .connect("mongodb://localhost:27017/MockDb")
  .then(() => console.log("MongoDB Connect successful"))
  .catch((err) => console.log(err));

const app = express();
//schema
const userSchema = new mongoose.Schema(
  {
    first_name: {
      type: String,
      required: true,
    },
    last_name: {
      type: String,
    },
    email: {
      type: String,
      required: true,
      unqiue: true,
    },
    gender: {
      type: String,
    },
  },
  { timestamps: true }
);
//models
const User = mongoose.model("Users", userSchema);

//middle ware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname)));

//Routes
app.get("/", (req, res) => {
  res.status(200).sendFile(path.join(__dirname, "index.html"));
});

app.get("/patch/:id", (req, res) => {
  res.status(200).sendFile(path.join(__dirname, "patch.html"));
});

app.get("/users", async (req, res) => {
  let allDBuser = await User.find({});
  const html = `
 <ul>
   ${allDBuser.map((u) => `<li>${u.first_name}</li>`).join("")}
 </ul>
 `;
  res.status(200).send(html);
});

app.get("/api/users", async (req, res) => {
  const allDBuser = await User.find({});
  res.status(200).json(allDBuser);
});

app
  .route("/api/users/:id")
  .get(async (req, res) => {
    const getuserId = await User.findById(req.params.id);
    if (!getuserId) {
      return res.status(404).json({ message: "User does not exist" });
    }
    res.status(200).json(getuserId);
  })
  .delete(async (req, res) => {
    const deleteuserId = await User.findByIdAndDelete(req.params.id);
    return res.status(200).json("User Deleted Sucessfull");
  });

app.post("/api/users", async (req, res) => {
  let body = req.body;
  let response = await User.create({
    first_name: body.first_name,
    last_name: body.last_name,
    email: body.email,
    gender: body.gender,
  });
  console.log(response);
  return res.status(200).json("Sucessful add to collections");
});

app.patch("/patch/:id", async (req, res) => {
  let allDBuser = await User.find({});
  let body = req.body;
  const id = req.params.id;
  console.log(body);
  const pathuserId = await User.findByIdAndUpdate(
    id,
    {
      $set: {
        first_name: body.first_name || allDBuser.first_name,
        last_name: body.last_name || allDBuser.last_name,
        email: body.email || allDBuser.email,
        gender: body.gender || allDBuser.gender,
      },
    },
    { new: true }
  );
  return res.status(200).json("User Updated");
});

app.listen(3001, () => {
  console.log("Server running at http://localhost:3001");
});
