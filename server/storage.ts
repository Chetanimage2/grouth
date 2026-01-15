import { db } from "./db";
import {
  contactRequests,
  faqs,
  features,
  type InsertContactRequest,
  type ContactRequest,
  type Faq,
  type Feature,
  type InsertFaq,
  type InsertFeature
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Contact Requests
  createContactRequest(request: InsertContactRequest): Promise<ContactRequest>;
  
  // FAQs
  getFaqs(): Promise<Faq[]>;
  createFaq(faq: InsertFaq): Promise<Faq>;
  
  // Features
  getFeatures(): Promise<Feature[]>;
  createFeature(feature: InsertFeature): Promise<Feature>;
}

export class DatabaseStorage implements IStorage {
  async createContactRequest(request: InsertContactRequest): Promise<ContactRequest> {
    const [contact] = await db
      .insert(contactRequests)
      .values(request)
      .returning();
    return contact;
  }

  async getFaqs(): Promise<Faq[]> {
    return await db.select().from(faqs);
  }

  async createFaq(faq: InsertFaq): Promise<Faq> {
    const [newFaq] = await db.insert(faqs).values(faq).returning();
    return newFaq;
  }

  async getFeatures(): Promise<Feature[]> {
    return await db.select().from(features);
  }

  async createFeature(feature: InsertFeature): Promise<Feature> {
    const [newFeature] = await db.insert(features).values(feature).returning();
    return newFeature;
  }
}

export const storage = new DatabaseStorage();
