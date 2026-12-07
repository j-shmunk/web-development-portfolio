import mongoose from "mongoose";

const colorSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    hex: {
      type: String,
      required: true,
      match: /^#[0-9A-Fa-f]{6}$/,
    },
  },
  { _id: false },
);

const colorwaySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    pack: { type: String, required: true, trim: true },
    athlete: { type: String, trim: true, default: "" },
    date: { type: Date, required: true },
    status: { type: String, enum: ["Released", "Reported"], required: true },
    colors: { type: [colorSchema], required: true, validate: [(items) => items.length >= 2, "At least two colors are required."] },
    description: { type: String, required: true, trim: true },
    sourceName: { type: String, required: true, trim: true },
    sourceUrl: {
      type: String,
      required: true,
      match: /^https:\/\/(www\.)?news\.google\.com\//,
    },
  },
  { timestamps: true },
);

colorwaySchema.index({ date: -1 });
colorwaySchema.index({ pack: 1, status: 1 });

export default mongoose.model("Colorway", colorwaySchema);
