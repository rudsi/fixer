import {
  pgTable,
  serial,
  varchar,
  timestamp,
  integer,
  doublePrecision,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

/* -------------------- CLIENTS TABLE -------------------- */
export const clients = pgTable("clients", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  password: varchar("password", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/* -------------------- PROVIDERS TABLE -------------------- */
export const providers = pgTable("providers", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  password: varchar("password", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/* -------------------- POSTS TABLE -------------------- */
export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  providerId: integer("provider_id")
    .notNull()
    .references(() => providers.id),
  title: varchar("title", { length: 255 }).notNull(),
  description: varchar("description", { length: 500 }).notNull(),
  hourlyRate: doublePrecision("hourly_rate").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/* -------------------- SLOTS TABLE -------------------- */
export const slots = pgTable("slots", {
  id: serial("id").primaryKey(),
  postId: integer("post_id")
    .notNull()
    .references(() => posts.id),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time").notNull(),
  isBooked: integer("is_booked").default(0).notNull(), // 0 = available, 1 = booked
});

/* -------------------- MATCHES TABLE -------------------- */
export const matches = pgTable("matches", {
  id: serial("id").primaryKey(),
  clientId: integer("client_id")
    .notNull()
    .references(() => clients.id),
  providerId: integer("provider_id")
    .notNull()
    .references(() => providers.id),
  matchedAt: timestamp("matched_at").defaultNow().notNull(),
});

/* -------------------- RELATIONS -------------------- */
export const clientsRelations = relations(clients, ({ many }) => ({
  matches: many(matches),
}));

export const providersRelations = relations(providers, ({ many }) => ({
  matches: many(matches),
  posts: many(posts),
}));

export const postsRelations = relations(posts, ({ one, many }) => ({
  provider: one(providers, {
    fields: [posts.providerId],
    references: [providers.id],
  }),
  slots: many(slots),
}));

export const slotsRelations = relations(slots, ({ one }) => ({
  post: one(posts, {
    fields: [slots.postId],
    references: [posts.id],
  }),
}));

export const matchesRelations = relations(matches, ({ one }) => ({
  client: one(clients, {
    fields: [matches.clientId],
    references: [clients.id],
  }),
  provider: one(providers, {
    fields: [matches.providerId],
    references: [providers.id],
  }),
}));
