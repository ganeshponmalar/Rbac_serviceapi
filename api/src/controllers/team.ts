import type { Response } from 'express';
import prisma from '../lib/prisma.js';
import type { AuthRequest } from '../middleware/auth.js';

export const createTeam = async (req: AuthRequest, res: Response) => {
    try {
        const { name, description } = req.body;
        const team = await prisma.team.create({
            data: { name, description }
        });
        res.status(201).json(team);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const getTeams = async (req: AuthRequest, res: Response) => {
    try {
        const teams = await prisma.team.findMany({
            include: {
                members: {
                    include: {
                        user: { select: { name: true, email: true, role: true } }
                    }
                }
            }
        });
        res.json(teams);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const addMember = async (req: AuthRequest, res: Response) => {
    try {
        const { teamId } = req.params;
        const { userId, role } = req.body;

        const teamMember = await prisma.teamMember.create({
            data: {
                teamId,
                userId,
                role: role || 'MEMBER'
            }
        });

        res.status(201).json(teamMember);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

export const removeMember = async (req: AuthRequest, res: Response) => {
    try {
        const { teamId, userId } = req.params;
        await prisma.teamMember.delete({
            where: {
                userId_teamId: { userId, teamId }
            }
        });
        res.status(200).json({ message: 'Member removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const updateTeam = async (req: AuthRequest, res: Response) => {
    try {
        const { teamId } = req.params;
        const { name, description } = req.body;
        const team = await prisma.team.update({
            where: { id: teamId },
            data: { name, description }
        });
        res.json(team);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const deleteTeam = async (req: AuthRequest, res: Response) => {
    try {
        const { teamId } = req.params;
        await prisma.team.delete({
            where: { id: teamId }
        });
        res.status(200).json({ message: 'Team deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
