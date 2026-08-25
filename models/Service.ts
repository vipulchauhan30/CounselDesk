import mongoose, { Schema, Document, Model } from "mongoose";

export interface IService extends Document {
  title: string;
  category: "Legal" | "Taxation" | "Corporate" | "Regulatory" | "Audit";
  description: string;
  fee: string;
  turnaroundTime: string;
  image: string;
  featured: boolean;
  deliverables: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema: Schema<IService> = new Schema(
  {
    title: {
      type: String,
      required: [true, "Service title is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["Legal", "Taxation", "Corporate", "Regulatory", "Audit"],
      default: "Legal",
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    fee: {
      type: String,
      required: [true, "Fee is required"],
      default: "₹1,500",
    },
    turnaroundTime: {
      type: String,
      default: "24-48 Hours",
    },
    image: {
      type: String,
      default: "/images/hero/gavel.jpg",
    },
    featured: {
      type: Boolean,
      default: false,
    },
    deliverables: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Service: Model<IService> = mongoose.models.Service || mongoose.model<IService>("Service", ServiceSchema);

export default Service;
