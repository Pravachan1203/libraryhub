import mongoose from "mongoose";

const BookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, index: true },
    author: { type: String, default: "Unknown" },
    description: { type: String, default: "" },
    category: { type: String, default: "General" },
    availability: { type: String, default: "Available" },
    sourceLink: { type: String, default: "" },
    price: { type: String, default: "" },
  },
  { timestamps: true }
);

BookSchema.index({ title: "text", author: "text", description: "text", category: "text" });

export default mongoose.model("Book", BookSchema);


