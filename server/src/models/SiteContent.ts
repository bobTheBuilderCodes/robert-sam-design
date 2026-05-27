import { Schema, model } from "mongoose";

const siteContentSchema = new Schema(
  {
    hero: {
      name: String,
      title: String,
      intro: String,
      availability: String
    },
    brands: [String],
    testimonials: [
      {
        id: String,
        quote: String,
        name: String,
        role: String,
        company: String
      }
    ],
    timeline: [
      {
        id: String,
        period: String,
        title: String,
        company: String,
        summary: String
      }
    ],
    skills: [
      {
        title: String,
        items: [String]
      }
    ],
    philosophy: [String],
    funFacts: [String],
    certifications: [String],
    seo: {
      title: String,
      description: String,
      keywords: [String]
    }
  },
  { timestamps: true }
);

export const SiteContent = model("SiteContent", siteContentSchema);
