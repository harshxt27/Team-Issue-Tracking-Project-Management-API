
import pool from "../config/database.js";
import { z } from "zod";

const createProjectSchema = z.object({
    name: z.string().trim().min(2).max(150),
    description: z.string().trim().max(2000).optional()
});

export const createProject = async (req, res) => {
    try {
        // Validate request body
        const validation = createProjectSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: "Invalid project data",
                errors: validation.error.issues
            });
        }

        const { name, description } = validation.data;

        // Create project for the authenticated user
        const result = await pool.query(
            `INSERT INTO projects (name, description, owner_id)
             VALUES ($1, $2, $3)
             RETURNING id, name, description, owner_id, created_at`,
            [name, description || null, req.user.id]
        );

        return res.status(201).json({
            success: true,
            message: "Project created successfully",
            project: result.rows[0]
        });

    } catch (error) {
        console.error("Create project error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
