const express = require("express");
const router = express.Router();

const {
  PostHomePage,
  PatchHomePage,
  getAPI,
  deleteAPI,
  getALLAPI,
  postAPI,
  patchAPI,
  getUserList,
} = require("../controllers/controller");
router.get("/", PostHomePage);

router.get("/patch/:id", PatchHomePage);

router.get("/users", getUserList);

router.get("/api/users", getALLAPI);

router.route("/api/users/:id").get(getAPI).delete(deleteAPI);

router.post("/api/users", postAPI);

router.patch("/patch/:id", patchAPI);

module.exports = router;
