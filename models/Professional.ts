import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProfessional extends Document {
  name: string;
  type: "Lawyer" | "Chartered Accountant" | "Corporate Consultant";
  qualification: string;
  experience: string;
  practiceAreas: string[];
  location: string;
  fee: string;
  rating: number;
  reviewsCount: number;
  image: string;
  verified: boolean;
  status: "Active" | "Pending" | "Suspended";
  consultationModes: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ProfessionalSchema: Schema<IProfessional> = new Schema(
  {
    name: {
      type: String,
      required: [true, "Professional name is required"],
      trim: true,
    },
    type: {
      type: String,
      required: [true, "Professional type is required"],
      enum: ["Advocate", "Lawyer", "Chartered Accountant", "Company Secretary", "Corporate Consultant", "Senior Counsel", "Arbitrator"],
      default: "Advocate",
    },
    qualification: {
      type: String,
      required: [true, "Qualification is required"],
    },
    experience: {
      type: String,
      required: [true, "Experience is required"],
    },
    practiceAreas: {
      type: [String],
      default: [],
    },
    location: {
      type: String,
      required: [true, "Location is required"],
    },
    fee: {
      type: String,
      required: [true, "Consultation fee is required"],
    },
    rating: {
      type: Number,
      default: 4.8,
    },
    reviewsCount: {
      type: Number,
      default: 25,
    },
    image: {
      type: String,
      default: "/images/hero/advocate.jpg",
    },
    verified: {
      type: Boolean,
      default: true,
    },
    status: {
      type: String,
      enum: ["Active", "Pending", "Suspended"],
      default: "Active",
    },
    consultationModes: {
      type: [String],
      default: ["Online Video", "Phone Call", "Office Visit"],
    },
  },
  {
    timestamps: true,
  }
);

const Professional: Model<IProfessional> =
  mongoose.models.Professional || mongoose.model<IProfessional>("Professional", ProfessionalSchema);

export default Professional;
