-- CreateTable
CREATE TABLE "public"."replies" (
    "id" UUID NOT NULL,
    "content" TEXT NOT NULL,
    "comment" UUID NOT NULL,
    "owner" UUID NOT NULL,
    "is_delete" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "replies_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."replies" ADD CONSTRAINT "replies_comment_fkey" FOREIGN KEY ("comment") REFERENCES "public"."comments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."replies" ADD CONSTRAINT "replies_owner_fkey" FOREIGN KEY ("owner") REFERENCES "public"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
