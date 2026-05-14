// Auction item schema — stored in MongoDB via Mongoose
const mongoose = require("mongoose");

const BidSchema = new mongoose.Schema(
  {
    bidder: { type: String, required: true, trim: true, minlength: 2, maxlength: 40 },
    amount: { type: Number, required: true, min: 0 },
    at: { type: Date, default: Date.now },
  },
  { _id: false }
);

const ItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 3, maxlength: 80 },
    description: { type: String, required: true, trim: true, minlength: 10, maxlength: 500 },
    category: {
      type: String,
      required: true,
      enum: ["Art", "Electronics", "Fashion", "Collectibles", "Vehicles", "Other"],
    },
    imageUrl: { type: String, required: true, trim: true, maxlength: 500 },
    startingPrice: { type: Number, required: true, min: 0 },
    currentBid: { type: Number, required: true, min: 0 },
    bidHistory: { type: [BidSchema], default: [] },
    endsAt: { type: Date, required: true },
  },
  { timestamps: true }
);

ItemSchema.index({ title: "text", description: "text" });
ItemSchema.index({ category: 1, endsAt: 1 });

module.exports = mongoose.model("Item", ItemSchema);
