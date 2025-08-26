import ReadingList from "../models/ReadingList.js";

export const addToReadingList = async (req, res) => {
  try {
    const { bookId, notes } = req.body;
    const item = await ReadingList.create({ user: req.user.id, book: bookId, notes: notes || "" });
    res.status(201).json(item);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Already in reading list" });
    }
    res.status(400).json({ message: err.message });
  }
};

export const removeFromReadingList = async (req, res) => {
  try {
    const { id } = req.params; // reading list item id
    const item = await ReadingList.findOneAndDelete({ _id: id, user: req.user.id });
    if (!item) return res.status(404).json({ message: "Not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const listReadingList = async (req, res) => {
  try {
    const items = await ReadingList.find({ user: req.user.id }).populate("book");
    res.json(items);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


