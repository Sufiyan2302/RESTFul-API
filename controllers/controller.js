const User = require("../models/models");
const path = require("path");

async function PostHomePage(req, res) {
  return res.status(200).sendFile(path.join(__dirname, "index.html"));
}

async function PatchHomePage(req, res) {
  return res.status(200).sendFile(path.join(__dirname, "patch.html"));
}

async function getAPI(req, res) {
  const getuserId = await User.findById(req.params.id);
  if (!getuserId) {
    return res.status(404).json({ message: "User does not exist" });
  }
  return res.status(200).json(getuserId);
}

async function deleteAPI(req, res) {
  const deleteuserId = await User.findByIdAndDelete(req.params.id);
  return res.status(200).json("User Deleted Sucessfull");
}

async function postAPI(req, res) {
  let body = req.body;
  let response = await User.create({
    first_name: body.first_name,
    last_name: body.last_name,
    email: body.email,
    gender: body.gender,
  });
  console.log(response);
  return res.status(200).json("Sucessful add to collections");
}
async function patchAPI(req, res) {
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
}

async function getALLAPI(req, res) {
  const allDBuser = await User.find({});
  res.status(200).json(allDBuser);
}

async function getUserList(req, res) {
  let allDBuser = await User.find({});
  const html = `
   <ul>
     ${allDBuser.map((u) => `<li>${u.first_name}</li>`).join("")}
   </ul>
   `;
  return res.status(200).send(html);
}
module.exports = {
  PostHomePage,
  PatchHomePage,
  getAPI,
  deleteAPI,
  getALLAPI,
  postAPI,
  patchAPI,
  getUserList,
};
