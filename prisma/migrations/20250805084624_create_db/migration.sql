-- AlterTable
ALTER TABLE "public"."comments" ALTER COLUMN "is_delete" SET DEFAULT false;

-- AlterTable
ALTER TABLE "public"."replies" ALTER COLUMN "is_delete" SET DEFAULT false;
