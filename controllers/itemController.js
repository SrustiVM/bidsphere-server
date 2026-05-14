// Controllers — business logic for auction items
const Item = require("../models/Item");

// GET /api/items?search=&category=
exports.list = async (req, res, next) => {
  try {
    const { search, category } = req.query;
    const filter = {};
    if (category && category !== "All") filter.category = category;
    if (search) filter.$text = { $search: search };
    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) { next(err); }
};

// POST /api/items
exports.create = async (req, res, next) => {
  try {
    const { title, description, category, imageUrl, startingPrice, endsAt } = req.body;
    const item = await Item.create({
      title, description, category, imageUrl,
      startingPrice, currentBid: startingPrice,
      endsAt: new Date(endsAt),
    });
    res.status(201).json(item);
  } catch (err) { next(err); }
};

// PUT /api/bid/:id
exports.placeBid = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { bidder, amount } = req.body;
    const item = await Item.findById(id);
    if (!item) return res.status(404).json({ error: "Item not found" });
    if (new Date(item.endsAt) < new Date()) return res.status(400).json({ error: "Auction has ended" });
    if (amount <= item.currentBid)
      return res.status(400).json({ error: `Bid must be greater than $${item.currentBid}` });
    item.currentBid = amount;
    item.bidHistory.push({ bidder, amount, at: new Date() });
    await item.save();
    res.json(item);
  } catch (err) { next(err); }
};

// DELETE /api/items/:id
exports.remove = async (req, res, next) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: "Item not found" });
    res.json({ ok: true });
  } catch (err) { next(err); }
};

// GET /api/leaderboard — top 5 by current bid
exports.leaderboard = async (_req, res, next) => {
  try {
    const items = await Item.find().sort({ currentBid: -1 }).limit(5);
    res.json(items);
  } catch (err) { next(err); }
};
