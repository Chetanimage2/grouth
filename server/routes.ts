import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertFaqSchema, insertFeatureSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Contact Requests
  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      const contact = await storage.createContactRequest(input);
      res.status(201).json(contact);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // FAQs
  app.get(api.faqs.list.path, async (req, res) => {
    const faqs = await storage.getFaqs();
    res.json(faqs);
  });

  // Features
  app.get(api.features.list.path, async (req, res) => {
    const features = await storage.getFeatures();
    res.json(features);
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingFaqs = await storage.getFaqs();
  if (existingFaqs.length === 0) {
    const faqsData = [
      {
        question: "Can you remove negative Amazon reviews?",
        answer: "We ensure rigorous adherence to Amazon's policies. While we cannot remove legitimate reviews, we specialize in identifying and removing reviews that violate marketplace guidelines, such as those from competitors or unverified purchases."
      },
      {
        question: "How do you handle sentiment for new product launches?",
        answer: "Our AI-driven sentiment analysis tracks early feedback across all channels, allowing us to identify potential issues and positive trends immediately, enabling rapid iteration and response."
      },
      {
        question: "Does this integrate with Shopify?",
        answer: "Yes, GrowthExa integrates seamlessly with Shopify, Amazon, Walmart, and other major e-commerce platforms to provide a unified view of your brand's reputation."
      }
    ];

    for (const faq of faqsData) {
      await storage.createFaq(faq);
    }
  }

  const existingFeatures = await storage.getFeatures();
  if (existingFeatures.length === 0) {
    const featuresData = [
      // Marketplace Reputation Optimization
      {
        title: "Review Harvesting",
        description: "Automated, ethical workflows to increase your 5-star review volume on targeted products.",
        icon: "Star",
        category: "reputation"
      },
      {
        title: "Dispute Resolution",
        description: "Proactive management of unfair reviews and listing strikes that hurt your seller health.",
        icon: "Scale",
        category: "reputation"
      },
      {
        title: "Brand Integrity",
        description: "Protect your official partnerships and logo from malicious third-party hijackers.",
        icon: "ShieldCheck",
        category: "reputation"
      },
      // Ecosystem
      {
        title: "Product Excellence",
        description: "Ensuring your foundation is solid.",
        icon: "Package",
        category: "ecosystem"
      },
      {
        title: "Review Refresh",
        description: "Strategic influx of legitimate user feedback.",
        icon: "RefreshCw",
        category: "ecosystem"
      },
      {
        title: "Algorithmic Lift",
        description: "Higher ranking due to social proof.",
        icon: "TrendingUp",
        category: "ecosystem"
      },
      {
        title: "Sales Conversion",
        description: "Trust converts clicks into loyal customers.",
        icon: "DollarSign",
        category: "ecosystem"
      },
      // Mastery Details
      {
        title: "Buy Box Defense",
        description: "Rigorous strategy to keep your products featured securely.",
        icon: "Box",
        category: "mastery"
      },
      {
        title: "Fair-play Win-Back",
        description: "Advanced techniques to regain lost ground unfairly.",
        icon: "Trophy",
        category: "mastery"
      },
      {
        title: "Beauty Authority",
        description: "Specialized guides for health and beauty niches.",
        icon: "Sparkles",
        category: "mastery"
      },
      {
        title: "Social Commerce",
        description: "Leveraging social proof for cross-platform sales.",
        icon: "Share2",
        category: "mastery"
      }
    ];

    for (const feature of featuresData) {
      await storage.createFeature(feature);
    }
  }
}
