import { relations } from 'drizzle-orm';
import {
  pgTable,
  text,
  timestamp,
  pgEnum,
  integer,
  unique,
  boolean,
} from 'drizzle-orm/pg-core';

export const providerEnum = pgEnum('provider', ['google', 'discord']);

export const activityStatusEnum = pgEnum('activity_status', [
  'online',
  'offline',
  'away',
]);

export const originalOrCanonEnum = pgEnum('original_or_canon', [
  'original',
  'canon',
]);

export const usersTable = pgTable(
  'users',
  {
    id: text('id').primaryKey(),
    username: text('username').notNull().unique(),
    first_name: text('first_name').notNull(),
    last_name: text('last_name').notNull(),
    email: text('email').notNull(),
    timezone: text('timezone').notNull(),
    age: text('age'),
    gender: text('gender'),
    biography: text('biography').default('').notNull(),
    provider: providerEnum('provider').notNull(),
    provider_id: text('provider_id').notNull(),
    activity_status: activityStatusEnum('activity_status')
      .default('offline')
      .notNull(),
    activity_status_text: text('activity_status_text'),
    followers_count: integer('followers_count').default(0).notNull(),
    following_count: integer('following_count').default(0).notNull(),
    profile_picture: text('profile_picture'),
    starters_count: integer('starters_count').default(0).notNull(),
    last_active_at: timestamp('last_active_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
    created_at: timestamp('created_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
    updated_at: timestamp('updated_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    unique('users_provider_identity_unique').on(
      table.provider,
      table.provider_id,
    ),
  ],
);

export const templatesTable = pgTable('templates', {
  id: text('id').primaryKey(),
  title: text('title').notNull().unique(),
  creator_id: text('creator_id')
    .notNull()
    .references(() => usersTable.id),
  template: text('template').notNull(),
  created_at: timestamp('created_at', {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
  updated_at: timestamp('updated_at', {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});

export const charactersTable = pgTable('characters', {
  id: text('id').primaryKey(),
  name: text('name').notNull().unique(),
  picture: text('picture').notNull(),
  show_on_profile: boolean('show_on_profile').default(true).notNull(),
  about_me: text('about_me').default('').notNull(),
  original_or_canon: originalOrCanonEnum('original_or_canon').notNull(),
  fandom: text('fandom'),
  creator_id: text('creator_id')
    .notNull()
    .references(() => usersTable.id),
  gender: text('gender').notNull(),
  personality: text('personality'),
  traits: text('traits'),
  likes: text('likes'),
  dislikes: text('dislikes'),
  hobbies: text('hobbies'),
  created_at: timestamp('created_at', {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
  updated_at: timestamp('updated_at', {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});

export const startersTable = pgTable('starters', {
  id: text('id').primaryKey(),
  content: text('content').notNull(),
  tags: text('tags').array(),
  owner_id: text('owner_id')
    .notNull()
    .references(() => usersTable.id),
  character_id: text('character_id').references(() => charactersTable.id),
  num_likes: integer('num_likes').default(0).notNull(),
  created_at: timestamp('created_at', {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
  updated_at: timestamp('updated_at', {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});

export const startersRelations = relations(startersTable, ({ one }) => ({
  owner: one(usersTable, {
    fields: [startersTable.owner_id],
    references: [usersTable.id],
  }),
}));
