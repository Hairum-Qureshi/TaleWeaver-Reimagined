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

export const messageForm = pgEnum('message_form', ['OOC', 'IC']);

export const notificationTypeEnum = pgEnum('notification_type', [
  'starter_response',
  'starter_like',
  'new_follower',
  'new_message',
]);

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

export const chatsTable = pgTable(
  'chats',
  {
    id: text('id').primaryKey(),
    latest_message_id: text('latest_message_id').references(
      () => messagesTable.id,
    ),
    starter_id: text('starter_id').references(() => startersTable.id),
    initiator_id: text('initiator_id')
      .notNull()
      .references(() => usersTable.id),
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
    ended_at: timestamp('ended_at', {
      withTimezone: true,
    }),
  },
  (table) => [
    unique('unique_starter_response').on(table.starter_id, table.initiator_id),
  ],
);

export const messagesTable = pgTable('messages', {
  id: text('id').primaryKey(),
  chat_id: text('chat_id')
    .notNull()
    .references(() => chatsTable.id),
  sender_id: text('sender_id')
    .notNull()
    .references(() => usersTable.id),
  form: messageForm('form').notNull().default('OOC'),
  content: text('content').notNull(),
  is_pinned: boolean('is_pinned').default(false).notNull(),
  reply_to_msg_id: text('reply_to_msg_id').references(() => messagesTable.id),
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

export const reactionsTable = pgTable(
  'reactions',
  {
    id: text('id').primaryKey(),
    message_id: text('message_id')
      .notNull()
      .references(() => messagesTable.id),
    user_id: text('user_id')
      .notNull()
      .references(() => usersTable.id),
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
  },
  (table) => [
    unique('unique_message_reaction').on(table.message_id, table.user_id),
  ],
);

export const notificationsTable = pgTable('notifications', {
  id: text('id').primaryKey(),
  user_id: text('user_id')
    .notNull()
    .references(() => usersTable.id),
  type: notificationTypeEnum('type').notNull(),
  content: text('content').notNull(),
  read: boolean('read').default(false).notNull(),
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

export const participantsTable = pgTable(
  'participants',
  {
    id: text('id').primaryKey(),
    chat_id: text('chat_id')
      .notNull()
      .references(() => chatsTable.id),
    user_id: text('user_id')
      .notNull()
      .references(() => usersTable.id),
    chat_is_muted: boolean('is_muted').default(false).notNull(),
    chat_is_pinned: boolean('chat_is_pinned').default(false).notNull(),
    latest_message_read_id: text('latest_message_read_id').references(
      () => messagesTable.id,
    ),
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
  },
  (table) => [
    unique('unique_chat_participant').on(table.chat_id, table.user_id),
  ],
);

export const startersRelations = relations(startersTable, ({ one }) => ({
  owner: one(usersTable, {
    fields: [startersTable.owner_id],
    references: [usersTable.id],
  }),
}));

export const chatsRelations = relations(chatsTable, ({ one, many }) => ({
  starter: one(startersTable, {
    fields: [chatsTable.starter_id],
    references: [startersTable.id],
  }),
  initiator: one(usersTable, {
    fields: [chatsTable.initiator_id],
    references: [usersTable.id],
  }),
  participants: many(participantsTable),
  latest_message: one(messagesTable, {
    fields: [chatsTable.latest_message_id],
    references: [messagesTable.id],
  }),
  messages: many(messagesTable),
}));

export const messagesRelations = relations(messagesTable, ({ one }) => ({
  chat: one(chatsTable, {
    fields: [messagesTable.chat_id],
    references: [chatsTable.id],
  }),
  sender: one(usersTable, {
    fields: [messagesTable.sender_id],
    references: [usersTable.id],
  }),
}));

export const participantsRelations = relations(
  participantsTable,
  ({ one }) => ({
    chat: one(chatsTable, {
      fields: [participantsTable.chat_id],
      references: [chatsTable.id],
    }),
    user: one(usersTable, {
      fields: [participantsTable.user_id],
      references: [usersTable.id],
    }),
  }),
);
