import { prisma } from "../prisma/client";
import { Request, Response } from "express";
import { UserColorPayload } from "@demoapp/common";

export const getColors = async (_req: Request, res: Response) => {
  try {
    const colors = await prisma.color.findMany();
    res.json(colors);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const getUserColors = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const user = await prisma.userColor.findUnique({ where: { id } });
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};

export const saveUserColors = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const payload: UserColorPayload = req.body;
    const user = await prisma.userColor.upsert({
      where: { id },
      update: { selectedColors: payload.selectedColors },
      create: { id, selectedColors: payload.selectedColors },
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};
