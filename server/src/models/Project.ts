import { Schema, model } from "mongoose";
import { slugify } from "../utils/slugify.js";

const seoSchema = new Schema(
  {
    title: String,
    description: String,
    keywords: [String]
  },
  { _id: false }
);

const projectSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, unique: true },
    category: { type: String, required: true },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: false },
    coverImage: { type: String, required: true },
    gallery: [String],
    tags: [String],
    year: String,
    metrics: [String],
    tools: [String],
    heroLabel: String,
    seo: seoSchema,
    problem: String,
    research: [String],
    personas: [String],
    wireframes: [String],
    results: [String],
    sortOrder: { type: Number, default: 0 }
  },
  { timestamps: true }
);

projectSchema.pre("validate", function assignSlug(next) {
  if (!this.slug && this.title) {
    this.slug = slugify(this.title);
  }
  next();
});

export const Project = model("Project", projectSchema);
