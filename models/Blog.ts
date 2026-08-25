import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBlog extends Document {
  title: string;
  slug: string;
  category: "Legal Insights" | "Corporate Law" | "Taxation & GST" | "Property Law" | "Litigation";
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  coverImage: string;
  excerpt: string;
  content: string;
  tags: string[];
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema: Schema<IBlog> = new Schema(
  {
    title: {
      type: String,
      required: [true, "Article title is required"],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["Legal Insights", "Corporate Law", "Taxation & GST", "Property Law", "Litigation"],
      default: "Legal Insights",
    },
    author: {
      type: String,
      required: [true, "Author name is required"],
      default: "Adv. Rajesh Varma",
    },
    authorRole: {
      type: String,
      default: "Senior High Court Advocate",
    },
    date: {
      type: String,
      default: () => new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    },
    readTime: {
      type: String,
      default: "5 min read",
    },
    coverImage: {
      type: String,
      default: "/images/hero/law-books.jpg",
    },
    excerpt: {
      type: String,
      required: [true, "Excerpt summary is required"],
    },
    content: {
      type: String,
      required: [true, "Full article content is required"],
    },
    tags: {
      type: [String],
      default: ["Law", "Compliance"],
    },
    published: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Blog: Model<IBlog> = mongoose.models.Blog || mongoose.model<IBlog>("Blog", BlogSchema);

export default Blog;
