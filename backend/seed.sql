-- Seed data for Avinash Cosmetics
-- Run after schema.sql:
--   mysql -u root -p cosmetics_store < seed.sql

USE cosmetics_store;

TRUNCATE TABLE order_items;
TRUNCATE TABLE orders;
TRUNCATE TABLE cart_items;
TRUNCATE TABLE products;

-- ===== Home page trending / most loved products =====
INSERT INTO products (name, category, tag, price, old_price, image, description, is_trending, is_popular) VALUES
('Hydrating Face Wash', 'skincare', 'Skin', 199, 250, 'n1.png', 'A gentle, pH-balanced face wash that hydrates while cleansing.', TRUE, TRUE),
('Vitamin C Serum', 'skincare', 'Skin', 299, 400, 'n2.png', 'Brightening Vitamin C serum for radiant, even-toned skin.', TRUE, TRUE),
('Matte Nail Set', 'nails', 'Nail', 150, NULL, 'n3.png', 'A matte finish nail polish set in trending shades.', TRUE, FALSE),
('Ruby Red Polish', 'nails', 'Nail', 120, 180, 'n4.png', 'Classic ruby red, long-lasting nail polish.', TRUE, TRUE),
('Bridal Lashes', 'makeup', 'Makeup', 240, NULL, 'n5.png', 'Premium bridal-quality false eyelashes for special occasions.', TRUE, FALSE),
('Glossy Top Coat', 'nails', 'Nail', 90, NULL, 'n6.png', 'High shine top coat for a salon-fresh finish.', TRUE, FALSE),
('Velvet Matte Lipstick', 'makeup', 'Makeup', 180, 240, 'n7.png', 'Long-wearing velvet matte lipstick in a rich pigmented shade.', TRUE, TRUE),
('Charcoal Face Wash', 'skincare', 'Skin', 140, NULL, 'n8.png', 'Deep-cleansing charcoal face wash for oily and combination skin.', TRUE, FALSE),
('Daily Moisturizer', 'skincare', 'Skin', 220, 300, 'n9.png', 'Lightweight daily moisturizer for all skin types.', TRUE, TRUE),
('Translucent Powder', 'makeup', 'Makeup', 160, NULL, 'n10.png', 'Weightless translucent setting powder for a natural finish.', TRUE, FALSE),
('Premium Eyelashes', 'makeup', 'Makeup', 240, 350, 'n5.png', 'Reusable premium false eyelashes with a natural look.', FALSE, TRUE);

-- ===== Skincare collection (15 products) =====
INSERT INTO products (name, category, tag, price, image, description) VALUES
('Hydrating Gel Wash', 'skincare', 'Face', 199, 'n1.png', 'A gentle gel-based cleanser that removes impurities without stripping skin.'),
('Vitamin C Bright Serum', 'skincare', 'Serum', 299, 'n2.png', 'Antioxidant-rich serum that brightens and evens skin tone.'),
('Ceramide Cream', 'skincare', 'Moisturizer', 240, 'n9.png', 'Barrier-repairing moisturizer packed with ceramides.'),
('Clay Purifying Mask', 'skincare', 'Mask', 180, 'n8.png', 'Detoxifying clay mask that draws out impurities.'),
('Retinol Eye Cream', 'skincare', 'Eye', 320, 'n7.png', 'Anti-aging eye cream that smooths fine lines.'),
('Rose Water Toner', 'skincare', 'Toner', 150, 'n1.png', 'Hydrating rose water toner that restores skin pH.'),
('Coffee Face Scrub', 'skincare', 'Scrub', 210, 'n2.png', 'Exfoliating coffee scrub for smoother, brighter skin.'),
('Mineral Sunscreen SPF50', 'skincare', 'SPF', 280, 'n9.png', 'Broad-spectrum mineral sunscreen, lightweight and non-greasy.'),
('Retinol Night Cream', 'skincare', 'Night', 350, 'n8.png', 'Overnight retinol treatment for renewed, youthful skin.'),
('Hyaluronic Sheet Mask', 'skincare', 'Sheet', 90, 'n7.png', 'Deeply hydrating sheet mask infused with hyaluronic acid.'),
('Micellar Water', 'skincare', 'Cleanser', 170, 'n1.png', 'No-rinse micellar water that gently removes makeup and dirt.'),
('Snail Essence', 'skincare', 'Essence', 390, 'n2.png', 'Repairing essence with snail mucin for a healthy glow.'),
('Vitamin B5 Ampoule', 'skincare', 'Ampoule', 430, 'n9.png', 'Concentrated ampoule that soothes and deeply hydrates.'),
('Rosehip Seed Oil', 'skincare', 'Oil', 510, 'n8.png', 'Cold-pressed rosehip oil to nourish and repair skin.'),
('Aloe Vera Gel', 'skincare', 'Gel', 120, 'n7.png', 'Soothing, multi-purpose aloe vera gel for skin and hair.');

-- ===== Hair care collection (15 products) =====
INSERT INTO products (name, category, tag, price, image, description) VALUES
('Keratin Smooth Shampoo', 'haircare', 'Shampoo', 210, 'n1.png', 'Sulfate-free keratin shampoo for smooth, frizz-free hair.'),
('Hair Growth Serum', 'haircare', 'Serum', 270, 'n2.png', 'Stimulating serum formulated to support healthy hair growth.'),
('Argan Oil Repair Mask', 'haircare', 'Mask', 340, 'n8.png', 'Deep conditioning mask enriched with argan oil.'),
('Moroccan Argan Oil', 'haircare', 'Oil', 180, 'n9.png', 'Lightweight argan oil for shine and frizz control.'),
('Coconut Conditioner', 'haircare', 'Conditioner', 160, 'n7.png', 'Nourishing coconut conditioner for soft, manageable hair.'),
('Volume Boost Shampoo', 'haircare', 'Shampoo', 190, 'n1.png', 'Volumizing shampoo for fine and flat hair.'),
('Split End Serum', 'haircare', 'Serum', 220, 'n2.png', 'Lightweight serum that seals and prevents split ends.'),
('Keratin Hair Mask', 'haircare', 'Mask', 390, 'n8.png', 'Intensive keratin treatment mask for damaged hair.'),
('Coconut Hair Oil', 'haircare', 'Oil', 130, 'n9.png', 'Classic coconut oil for scalp nourishment and shine.'),
('Strengthening Conditioner', 'haircare', 'Conditioner', 210, 'n7.png', 'Fortifying conditioner that reduces breakage.'),
('Anti-Dandruff Shampoo', 'haircare', 'Shampoo', 170, 'n1.png', 'Medicated shampoo that controls dandruff and scalp itch.'),
('Scalp Cooling Serum', 'haircare', 'Serum', 250, 'n2.png', 'Refreshing serum that soothes and cools the scalp.'),
('Color Protect Mask', 'haircare', 'Mask', 320, 'n8.png', 'Color-safe mask that locks in vibrancy and hydration.'),
('Rosemary Hair Oil', 'haircare', 'Oil', 200, 'n9.png', 'Stimulating rosemary oil blend for a healthy scalp.'),
('Leave-In Conditioner', 'haircare', 'Conditioner', 180, 'n7.png', 'Lightweight leave-in conditioner for all-day softness.');

-- ===== Makeup collection (15 products) =====
INSERT INTO products (name, category, tag, price, image, description) VALUES
('Matte Lipstick - Red Velvet', 'makeup', 'Lips', 180, 'n7.png', 'Richly pigmented matte lipstick in classic red velvet.'),
('Bridal Silk Lashes', 'makeup', 'Lashes', 240, 'n5.png', 'Silky, natural-looking lashes designed for bridal looks.'),
('HD Setting Powder', 'makeup', 'Face', 160, 'n10.png', 'Finely milled powder for a soft-focus, HD finish.'),
('Magnetic Eyeliner & Lashes', 'makeup', 'Eyes', 290, 'n5.png', 'Magnetic eyeliner and lash set for effortless application.'),
('Cream Blush Stick', 'makeup', 'Blush', 140, 'n10.png', 'Buildable cream blush stick for a natural flush.'),
('Liquid Foundation', 'makeup', 'Foundation', 350, 'n7.png', 'Medium-to-full coverage foundation with a natural finish.'),
('Full Coverage Concealer', 'makeup', 'Concealer', 220, 'n5.png', 'Creamy concealer that covers blemishes and dark circles.'),
('Liquid Highlighter', 'makeup', 'Highlighter', 190, 'n10.png', 'Dewy liquid highlighter for a radiant glow.'),
('Matte Bronzer', 'makeup', 'Bronzer', 270, 'n7.png', 'Buildable matte bronzer for natural-looking warmth.'),
('Volumizing Mascara', 'makeup', 'Mascara', 210, 'n5.png', 'Clump-free mascara that adds dramatic volume.'),
('Waterproof Eyeliner', 'makeup', 'Eyeliner', 130, 'n10.png', 'Smudge-proof, waterproof eyeliner that lasts all day.'),
('Shiny Lip Gloss', 'makeup', 'Lip Gloss', 110, 'n7.png', 'Non-sticky lip gloss with a high-shine finish.'),
('Poreless Primer', 'makeup', 'Primer', 280, 'n5.png', 'Silky primer that blurs pores for a smooth base.'),
('Longwear Setting Spray', 'makeup', 'Setting Spray', 250, 'n10.png', 'All-day setting spray that locks makeup in place.'),
('Precision Lip Liner', 'makeup', 'Lip Liner', 90, 'n7.png', 'Creamy, precise lip liner that prevents feathering.');

-- ===== Nails =====
INSERT INTO products (name, category, tag, price, image, description) VALUES
('Nail Strengthener', 'nails', 'Nail', 110, 'n6.png', 'Strengthening base coat that repairs brittle nails.');
