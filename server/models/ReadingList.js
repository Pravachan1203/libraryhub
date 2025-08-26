import mongoose from "mongoose";

const ReadingListSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

ReadingListSchema.index({ user: 1, book: 1 }, { unique: true });

export default mongoose.model("ReadingList", ReadingListSchema);


