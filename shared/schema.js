import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const kathas = pgTable("kathas", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  kathaNumber: text("katha_number").notNull().unique(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  propertyId: text("property_id").notNull(),
  address: text("address").notNull(),
  generatedDate: timestamp("generated_date").notNull().defaultNow(),
});

export const insertKathaSchema = createInsertSchema(kathas).omit({
  id: true,
  generatedDate: true,
}).extend({
  kathaNumber: z.string().min(1, "Katha number is required"),
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  propertyId: z.string().min(1, "Property ID is required"),
  address: z.string().min(1, "Address is required"),
});
