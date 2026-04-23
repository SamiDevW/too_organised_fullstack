import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import userRepository from '../repositories/userRepository.js';
import dotenv from 'dotenv';
dotenv.config();

const authController = {
    register: async (req, res) => {
        const { username, email, password } = req.body;

        const existingUser = await userRepository.findByEmail(email);
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await argon2.hash(password);

        const userId = await userRepository.create(username, email, hashedPassword);
        const user = await userRepository.findById(userId);

        res.status(201).json({
            message: 'User registered successfully',
            token: jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '1h' }),
            user
        });
    },

    login: async (req, res) => {
        const { email, password } = req.body;

        const user = await userRepository.findByEmail(email);
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const validPassword = await argon2.verify(user.password, password);
        if (!validPassword) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.json({ token, user: { id: user.id, username: user.username, public_tag: user.public_tag, email: user.email } });
    },

    checkAuth: async (req, res) => {
        const user = await userRepository.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ user });
    }
};

export default authController;
