-- 移除 trackingNumber 默认值（如果还有的话）
ALTER TABLE "Order" ALTER COLUMN "trackingNumber" DROP DEFAULT;

ALTER TABLE "Order"
ALTER COLUMN "trackingNumber" SET NOT NULL;

CREATE UNIQUE INDEX "Order_trackingNumber_key" ON "Order"("trackingNumber");
