import { Request, Response, NextFunction } from "express";
import { Post } from "../models/post.models";
import { User } from "../models/users.models";
import { Like } from "../models/likes.models";
import { ApiError } from "../utils/ApiError";
import { Op } from "@sequelize/core";
import { sequelize } from "../config/db.config";
import { QueryTypes } from "@sequelize/core";

async function createPost(req: Request, res: Response, next: NextFunction) {
  try {
    const { content, tags, metadata } = req.body;
    const userId = req?.user?.id;

    if (!userId || !content) {
      return next(new ApiError("user id and content are required", 400));
    }

    const existingUser = await User.findByPk(userId);

    if (!existingUser) {
      return next(new ApiError("User not found", 404));
    }

    const post = await Post.create({
      user_id: userId,
      content,
      tags: tags || [],
      metadata: metadata || {},
    });

    res.status(201).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
}

//Get all post with author and like count
async function getAllPosts(req: Request, res: Response, next: NextFunction) {
  try {
    const page = parseInt(req.query?.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = (page - 1) * limit;

    const { count, rows: posts } = await Post.findAndCountAll({
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "name"],
        },
      ],
      order: [["created_at", "DESC"]],
      limit,
      offset,
    });

    if (!posts) {
      return next(new ApiError("can not find posts", 404));
    }

    res.status(200).json({
      success: true,
      data: posts,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    next(error);
  }
}

//Get post by ID
async function getPostById(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    const post = await Post.findByPk(id, {
      include: [
        {
          model: User,
          as: "author",
          attributes: ["id", "name"],
        },
        {
          model: Like,
          as: "likes",
          include: [
            {
              model: User,
              as: "user",
              attributes: ["id", "name"],
            },
          ],
        },
      ],
    });
    if (!post) {
      return next(new ApiError("can not find post", 404));
    }
    res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
}

//find posts with a specific tag

async function getPostByTags(req: Request, res: Response, next: NextFunction) {
  try {
    const { tag } = req.params;

    if (!tag) {
      return next(new ApiError("Tag is required", 400));
    }

    // const posts = await sequelize.query(
    //   "select * from posts where tags @> ARRAY[:tag]::varchar[]",
    //   {
    //     replacements: { tag },
    //     type: QueryTypes.SELECT,
    //   },
    // );
    const posts = await Post.findAll({
      where: {
        tags: {
          [Op.contains]: [tag],
        },
      },
    });
    if (!posts) {
      return next(new ApiError("can not find posts with tag " + tag, 404));
    }
    res.status(200).json({
      success: true,
      data: posts,
    });
  } catch (error) {
    next(error);
  }
}

// full tex search in post
async function searchPost(req: Request, res: Response, next: NextFunction) {
  try {
    const { q } = req.query;
    console.log("query", q);
    if (!q || typeof q !== "string") {
      return next(new ApiError("Search query 'q' is required", 400));
    }

    const posts = await sequelize.query(
      "select * from posts where to_tsvector('english',content) @@ plainto_tsquery(:q)",
      {
        replacements: { q },
        type: QueryTypes.SELECT,
      },
    );

    if (posts.length == 0) {
      return next(new ApiError("can not find post", 404));
    }

    res.status(200).json({
      success: true,
      message: "post get success",
      data: posts,
    });
  } catch (error) {
    next(error);
  }
}

//update posts
async function updatePost(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { content, tags, metadata } = req.body;

    const post = await Post.findByPk(id);
    if (!post) {
      return next(new ApiError("Post not found", 404));
    }

    if (content !== undefined) post.content = content;
    if (tags !== undefined) post.tags = tags;
    if (metadata !== undefined) post.metadata = metadata;

    await post.save();

    res.status(200).json({
      success: true,
      message: "Post updated successfully",
      data: post,
    });
  } catch (error) {
    next(error);
  }
}

//delete posts
async function deletePost(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    const post = await Post.findByPk(id);
    if (!post) {
      return next(new ApiError("Post not found", 404));
    }

    await post.destroy();

    res.status(200).json({
      success: true,
      message: "Post deleted successfully",
    });
  } catch (error) {
    next(error);
  }
}

export {
  createPost,
  getAllPosts,
  getPostById,
  getPostByTags,
  searchPost,
  updatePost,
  deletePost,
};
