-- AddForeignKey
ALTER TABLE "public"."Terminal" ADD CONSTRAINT "Terminal_managerID_fkey" FOREIGN KEY ("managerID") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
