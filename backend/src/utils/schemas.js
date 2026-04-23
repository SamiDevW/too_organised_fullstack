import { z } from 'zod';

export const registerSchema = z.object({
    username: z.string().min(3).max(50),
    email: z.email(),
    password: z.string().min(6)
});

export const loginSchema = z.object({
    email: z.email(),
    password: z.string()
});

export const taskSchema = z.object({
    title: z.string().min(1).max(255),
    description: z.string().optional(),
    status: z.enum(['todo', 'in_progress', 'done']).optional(),
    projectId: z.number(),
    assignedTo: z.number().optional().nullable()
});

export const projectSchema = z.object({
    name: z.string().min(1).max(255),
    description: z.string().optional()
});

export const addMemberSchema = z.object({
    publicTag: z.string().min(5)
});
