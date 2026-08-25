import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICase extends Document {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  serviceTitle: string;
  assignedProfessional: string;
  consultationDate: string;
  consultationMode: "Online Video" | "Phone Call" | "Office Visit";
  status: "Pending" | "Confirmed" | "In-Progress" | "Completed" | "Cancelled";
  amount: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CaseSchema: Schema<ICase> = new Schema(
  {
    clientName: {
      type: String,
      required: [true, "Client name is required"],
      trim: true,
    },
    clientEmail: {
      type: String,
      required: [true, "Client email is required"],
      lowercase: true,
      trim: true,
    },
    clientPhone: {
      type: String,
      required: [true, "Client phone is required"],
      trim: true,
    },
    serviceTitle: {
      type: String,
      required: [true, "Service title is required"],
    },
    assignedProfessional: {
      type: String,
      required: [true, "Assigned professional is required"],
      default: "Adv. Rajesh Varma",
    },
    consultationDate: {
      type: String,
      required: [true, "Consultation date is required"],
    },
    consultationMode: {
      type: String,
      enum: ["Online Video", "Phone Call", "Office Visit"],
      default: "Online Video",
    },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "In-Progress", "Completed", "Cancelled"],
      default: "Pending",
    },
    amount: {
      type: String,
      default: "₹1,500",
    },
    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Case: Model<ICase> = mongoose.models.Case || mongoose.model<ICase>("Case", CaseSchema);

export default Case;
