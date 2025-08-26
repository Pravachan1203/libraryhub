import fetch from "node-fetch";
import Book from "../models/Books.js";

// Simple scraper using Open Library Search API for demo purposes
// Fetches books for a fixed query and upserts into DB
export const scrapeAndSave = async (req, res) => {
  try {
    const query = (req.query.q || "javascript").toString();
    const limit = Number(req.query.limit || 20);
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=${limit}`;
    const r = await fetch(url);
    if (!r.ok) throw new Error(`Upstream responded ${r.status}`);
    const data = await r.json();
    const docs = data.docs || [];

    const ops = docs.map((d) => {
      const title = d.title || "Untitled";
      const author = (d.author_name && d.author_name[0]) || "Unknown";
      const description = d.first_sentence ? (Array.isArray(d.first_sentence) ? d.first_sentence[0] : d.first_sentence) : "";
      const category = (d.subject && d.subject[0]) || "General";
      const sourceLink = d.key ? `https://openlibrary.org${d.key}` : "";
      return {
        updateOne: {
          filter: { title, author },
          update: {
            $set: {
              title,
              author,
              description,
              category,
              availability: "Available",
              sourceLink,
            },
          },
          upsert: true,
        },
      };
    });

    if (ops.length) {
      await Book.bulkWrite(ops);
    }

    res.json({ insertedOrUpdated: ops.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get list of scraped books
export const getScrapedBooks = async (req, res) => {
  try {
    const { page = 1, limit = 20, q } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    
    const filter = {};
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { author: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } }
      ];
    }
    
    const [items, total] = await Promise.all([
      Book.find(filter).skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
      Book.countDocuments(filter),
    ]);
    
    res.json({ 
      items, 
      total, 
      page: Number(page), 
      limit: Number(limit),
      message: "Scraped books retrieved successfully"
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


