import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const membershipApplications = pgTable("membership_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  referenceNumber: text("reference_number").notNull().unique(),
  membershipType: text("membership_type").notNull(),
  fullName: text("full_name").notNull(),
  nationality: text("nationality").notNull(),
  nationalId: text("national_id").notNull(),
  email: text("email").notNull(),
  mobilePhone: text("mobile_phone").notNull(),
  workNature: text("work_nature").notNull(),
  otherMemberships: text("other_memberships"),
  experienceAreas: text("experience_areas").array().notNull(),
  experienceOther: text("experience_other"),
  civilIdPath: text("civil_id_path").notNull(),
  signaturePath: text("signature_path").notNull(),
  submittedAt: timestamp("submitted_at").notNull().defaultNow(),
});

export const insertMembershipApplicationSchema = createInsertSchema(membershipApplications).omit({
  id: true,
  referenceNumber: true,
  submittedAt: true,
});

export type InsertMembershipApplication = z.infer<typeof insertMembershipApplicationSchema>;
export type MembershipApplication = typeof membershipApplications.$inferSelect;
