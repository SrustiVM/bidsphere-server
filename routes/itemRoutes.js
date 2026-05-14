// Auction item REST routes
const router = require("express").Router();
const { body, param, validationResult } = require("express-validator");
const ctrl = require("../controllers/itemController");

const CATEGORIES = ["Art", "Electronics", "Fashion", "Collectibles", "Vehicles", "Other"];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

// GET /api/items
router.get("/items", ctrl.list);

// POST /api/items
router.post(
  "/items",
  [
    body("title").isString().trim().isLength({ min: 3, max: 80 }),
    body("description").isString().trim().isLength({ min: 10, max: 500 }),
    body("category").isIn(CATEGORIES),
    body("imageUrl").isURL().isLength({ max: 500 }),
    body("startingPrice").isFloat({ gt: 0 }),
    body("endsAt").isISO8601(),
  ],
  validate,
  ctrl.create
);

// PUT /api/bid/:id
router.put(
  "/bid/:id",
  [
    param("id").isMongoId(),
    body("bidder").isString().trim().isLength({ min: 2, max: 40 }),
    body("amount").isFloat({ gt: 0 }),
  ],
  validate,
  ctrl.placeBid
);

// DELETE /api/items/:id
router.delete("/items/:id", [param("id").isMongoId()], validate, ctrl.remove);

// GET /api/leaderboard
router.get("/leaderboard", ctrl.leaderboard);

module.exports = router;
