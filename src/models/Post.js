import mongoose from "mongoose";
import slugify from "slugify";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"]
    },
    slug: {
      type: String,
      unique: true
    },
    content: {
      type: String,
      required: [true, "Content is required"]
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft"
    },
    tags: [String],
    deletedAt: Date
  },
  { timestamps: true }
);

postSchema.pre("save", function () {
  if (this.isModified("title")) {
    this.slug = slugify(this.title, { lower: true, strict: true });
    console.log("Slug generated:", this.slug);
  }
});

const Post = mongoose.model("Post", postSchema);

export default Post;
