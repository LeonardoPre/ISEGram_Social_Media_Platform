DROP TABLE IF EXISTS "posts";

CREATE SEQUENCE IF NOT EXISTS "posts_id_seq";

CREATE TABLE "posts" (
                           "id" bigint DEFAULT nextval('posts_id_seq') NOT NULL,
                           "user_id" bigint,
                           "body" text,
                           "created_at" text,
                           "updated_at" text,
                           "shared_with" text,
                           "likes_count" int,
                           "comments_count" int,
                           CONSTRAINT "posts_pkey" PRIMARY KEY ("id")
);