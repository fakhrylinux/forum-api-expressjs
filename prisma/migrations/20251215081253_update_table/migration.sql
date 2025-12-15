/*
  Warnings:

  - You are about to drop the `replies` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."replies" DROP CONSTRAINT "replies_comment_fkey";

-- DropForeignKey
ALTER TABLE "public"."replies" DROP CONSTRAINT "replies_owner_fkey";

-- DropTable
DROP TABLE "public"."replies";
