import mongoose, { Schema, models } from "mongoose";

const contactoSchema = new Schema(
    {
        fullName: { type: String, required: true },
        email: { type: String, required: true },
        message: { type: String, required: true },
    },
    {
        timestamps: true, // genera createdAt y updatedAt automáticamente
    }
);

export const contacto =
    models.contacto || mongoose.model("contacto", contactoSchema);
