const express = require("express");
const router = express.Router();
const championController = require("../controllers/championController");

router.post("/champions", championController.createChampion);
router.get("/champions", championController.getChampions);
router.get("/champions/:id", championController.getChampion);
router.put("/champions/:id", championController.updateChampion);
router.delete("/champions/:id", championController.deleteChampion);

module.exports = router;
