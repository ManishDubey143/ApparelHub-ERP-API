const router = require("express").Router();
const upload = require("../middleware/upload");
const { isAdmin, verifyToken } = require("../middleware/auth.middleware");
const bannerCtrl = require("../controllers/banner.controller");

/**
 * @swagger
 * /banners:
 *   post:
 *     summary: Create a new banner (Admin only)
 *     tags: [Banners]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - image
 *               - position
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Buy 2 Get 1 Free"
 *               subtitle:
 *                 type: string
 *                 example: "Limited time offer"
 *               description:
 *                 type: string
 *                 example: "Premium streetwear collection"
 *               button_text:
 *                 type: string
 *                 example: "Shop Now"
 *               badge_text:
 *                 type: string
 *                 example: "🔥 HOT"
 *               position:
 *                 type: string
 *                 example: "HOME"
 *               redirect_url:
 *                 type: string
 *                 example: "/sale"
 *               is_active:
 *                 type: boolean
 *                 example: true
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Banner created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin only
 */
router.post(
  "/",
  verifyToken,
  isAdmin,
  upload.single("image"),
  bannerCtrl.createBanner
);

/**
 * @swagger
 * /banners:
 *   get:
 *     summary: Get active banners
 *     tags: [Banners]
 *     responses:
 *       200:
 *         description: List of active banners
 */
router.get("/active", bannerCtrl.getActiveBanners);

module.exports = router;
