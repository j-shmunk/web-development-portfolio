import express from "express";
import Colorway from "../models/colorway.js";

const router = express.Router();

const sortOptions = {
  "date-desc": { date: -1, name: 1 },
  "date-asc": { date: 1, name: 1 },
  "name-asc": { name: 1 },
  "name-desc": { name: -1 },
};

const filterFields = ["search", "pack", "athlete", "status", "sort"];

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

router.get("/", async (req, res) => {
  const filters = Object.fromEntries(
    filterFields.map((field) => [field, req.query[field] ?? ""]),
  );

  if (Object.values(filters).some((value) => typeof value !== "string")) {
    return res.status(400).json({ message: "Search, filter, and sort values must be text." });
  }
  if (filters.search.length > 100 || filters.pack.length > 100 || filters.athlete.length > 100) {
    return res.status(400).json({ message: "Search and filter values must be 100 characters or fewer." });
  }
  if (filters.status && !["Released", "Reported"].includes(filters.status)) {
    return res.status(400).json({ message: "Source status is invalid." });
  }
  if (!Object.prototype.hasOwnProperty.call(sortOptions, filters.sort || "date-desc")) {
    return res.status(400).json({ message: "Sort option is invalid." });
  }

  const query = {};
  if (filters.search.trim()) {
    const pattern = new RegExp(escapeRegex(filters.search.trim()), "i");
    query.$or = [
      { name: pattern },
      { pack: pattern },
      { athlete: pattern },
      { description: pattern },
      { "colors.label": pattern },
    ];
  }
  if (filters.pack) query.pack = filters.pack;
  if (filters.athlete) query.athlete = filters.athlete;
  if (filters.status) query.status = filters.status;

  try {
    const colorways = await Colorway.find(query).sort(sortOptions[filters.sort || "date-desc"]).lean();
    return res.json(colorways);
  } catch (error) {
    console.error("Could not retrieve colorways:", error);
    return res.status(500).json({ message: "The colorway catalog is temporarily unavailable." });
  }
});

export default router;
