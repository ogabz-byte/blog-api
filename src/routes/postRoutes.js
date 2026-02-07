import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createPost,
  getPosts,
  getSinglePost,
  updatePost,
  deletePost
} from "../controllers/postControllers.js";

const router = express.Router();

router.post("/", protect, createPost);
router.get("/", getPosts);
router.get("/:slug", getSinglePost);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

export default router;
