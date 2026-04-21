import { Request, Response, NextFunction } from "express";
import { sequelize } from "../config/db.config";
import { QueryTypes } from "@sequelize/core";
import { ApiError } from "../utils/ApiError";

// rank user by post count
async function rankUserByPostCount(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const result = await sequelize.query(
      `select u.id ,u.name ,count(p.id) 
            as post_count,
            rank() over (order by count(p.id) desc) as row_num
            from users u
            left join posts p on u.id=p.user_id
            group by u.id,u.name order by row_num asc
        `,
      {
        type: QueryTypes.SELECT,
      },
    );

    if (!result) {
      return next(new ApiError("can no find posts", 404));
    }
    res.status(200).json({
      success: true,
      message: "User ranked by post count",
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

//top 5 most liked posts
async function topLikedPosts(req: Request, res: Response, next: NextFunction) {
  try {
    const limit = parseInt(req.query.limit as string) || 5;

    const results = await sequelize.query(
      `
      SELECT 
        p.id,
        p.content,
        p.tags,
        p.metadata,
        u.name AS author_name,
        COUNT(l.id) AS like_count,
        RANK() OVER (ORDER BY COUNT(l.id) DESC) AS rank
      FROM posts p
      JOIN users u ON p.user_id = u.id
      LEFT JOIN likes l ON p.id = l.post_id
      GROUP BY p.id, p.content, p.tags, p.metadata, u.name
      ORDER BY like_count DESC
      LIMIT :limit
      `,
      {
        type: QueryTypes.SELECT,
        replacements: { limit },
      },
    );

    res.status(200).json({
      success: true,
      message: `Top ${limit} most liked posts`,
      data: results,
    });
  } catch (error) {
    next(error);
  }
}

//  Get previous post of each user
async function getUserPostsWithLag(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const results = await sequelize.query(
      `
      SELECT 
        u.name AS author_name,
        p.id AS post_id,
        p.content,
        p."create_at" AS created_at,
        LAG(p.content) OVER (PARTITION BY p.user_id ORDER BY p."createdAt") AS previous_post_content,
        LAG(p."createdAt") OVER (PARTITION BY p.user_id ORDER BY p."createdAt") AS previous_post_date,
        LEAD(p.content) OVER (PARTITION BY p.user_id ORDER BY p."createdAt") AS next_post_content
      FROM posts p
      JOIN users u ON p.user_id = u.id
      ORDER BY u.name, p."created_at"
      `,
      { type: QueryTypes.SELECT },
    );

    res.status(200).json({
      success: true,
      message: "User posts with previous/next post (LAG/LEAD window functions)",
      data: results,
    });
  } catch (error) {
    next(error);
  }
}

// get users with their post stats using WITH query
async function userPostStats(req: Request, res: Response, next: NextFunction) {
  try {
    const results = await sequelize.query(
      `
      WITH post_stats AS (
        SELECT 
          user_id,
          COUNT(*) AS total_posts,
          MAX("create_at") AS last_post_date
        FROM posts
        GROUP BY user_id
      ),
      like_stats AS (
        SELECT 
          p.user_id,
          COUNT(l.id) AS total_likes_received
        FROM posts p
        LEFT JOIN likes l ON p.id = l.post_id
        GROUP BY p.user_id
      )
      SELECT 
        u.id,
        u.name,
        u.email,
        COALESCE(ps.total_posts, 0) AS total_posts,
        COALESCE(ls.total_likes_received, 0) AS total_likes_received,
        ps.last_post_date,
        CASE 
          WHEN COALESCE(ps.total_posts, 0) = 0 THEN 0
          ELSE ROUND(COALESCE(ls.total_likes_received, 0)::numeric / ps.total_posts, 2)
        END AS avg_likes_per_post
      FROM users u
      LEFT JOIN post_stats ps ON u.id = ps.user_id
      LEFT JOIN like_stats ls ON u.id = ls.user_id
      ORDER BY total_likes_received DESC
      `,
      { type: QueryTypes.SELECT },
    );

    res.status(200).json({
      success: true,
      message: "User post statistics (using CTEs)",
      data: results,
    });
  } catch (error) {
    next(error);
  }
}

// Day 5: Search posts by JSONB metadata field
async function searchByMetadata(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { key, value } = req.query;

    if (!key || !value) {
      return next(
        new ApiError("Both 'key' and 'value' query params are required", 400),
      );
    }

    const results = await sequelize.query(
      `
      SELECT 
        p.id,
        p.content,
        p.tags,
        p.metadata,
        u.name AS author_name,
        p."createdAt"
      FROM posts p
      JOIN users u ON p.user_id = u.id
      WHERE p.metadata ->> :key = :value
      ORDER BY p."createdAt" DESC
      `,
      {
        type: QueryTypes.SELECT,
        replacements: { key, value },
      },
    );

    res.status(200).json({
      success: true,
      message: `Posts where metadata.${key} = "${value}"`,
      data: results,
      count: results.length,
    });
  } catch (error) {
    next(error);
  }
}

//Top Customers using CTE as a programmatic view
async function topCustomers(req: Request, res: Response, next: NextFunction) {
  try {
    const results = await sequelize.query(
      `
      SELECT 
        u.id,
        u.name,
        u.email,
        COUNT(o.id) AS total_orders,
        SUM(o."totalAmount") AS total_spent,
        AVG(o."totalAmount") AS avg_order_value,
        RANK() OVER (ORDER BY SUM(o."totalAmount") DESC) AS spending_rank
      FROM users u
      JOIN orders o ON u.id = o.user_id
      GROUP BY u.id, u.name, u.email
      HAVING COUNT(o.id) >= 1
      ORDER BY total_spent DESC
      LIMIT 10
      `,
      { type: QueryTypes.SELECT },
    );

    res.status(200).json({
      success: true,
      message: "Top 10 customers by spending",
      data: results,
    });
  } catch (error) {
    next(error);
  }
}

export {
  rankUserByPostCount,
  topLikedPosts,
  getUserPostsWithLag,
  userPostStats,
  searchByMetadata,
  topCustomers,
};
