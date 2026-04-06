import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { parseCreateSale, parseEvaluate, parseSaleId } from "../validators/sales.js";

export const salesRouter = Router();

function averageScore(sales: { score: number | null }[]): number | null {
  const scored = sales.filter((s): s is { score: number } => s.score !== null);
  if (scored.length === 0) return null;
  const sum = scored.reduce((acc, s) => acc + s.score, 0);
  return Math.round((sum / scored.length) * 100) / 100;
}

salesRouter.get("/", async (_req, res, next) => {
  try {
    const sales = await prisma.sale.findMany({ orderBy: { id: "asc" } });
    res.json({ sales, averageScore: averageScore(sales) });
  } catch (e) {
    next(e);
  }
});

salesRouter.post("/", async (req, res, next) => {
  try {
    const parsed = parseCreateSale(req.body ?? {});
    if (!parsed.ok) {
      res.status(400).json({ error: parsed.error });
      return;
    }
    const sale = await prisma.sale.create({
      data: {
        customer: parsed.customer,
        product: parsed.product,
        amount: parsed.amount
      }
    });
    res.status(201).json(sale);
  } catch (e) {
    next(e);
  }
});

salesRouter.post("/:id/evaluate", async (req, res, next) => {
  try {
    const idParsed = parseSaleId(req.params.id);
    if (!idParsed.ok) {
      res.status(400).json({ error: idParsed.error });
      return;
    }
    const bodyParsed = parseEvaluate(req.body ?? {});
    if (!bodyParsed.ok) {
      res.status(400).json({ error: bodyParsed.error });
      return;
    }
    const existing = await prisma.sale.findUnique({ where: { id: idParsed.id } });
    if (!existing) {
      res.status(404).json({ error: "sale not found" });
      return;
    }
    const sale = await prisma.sale.update({
      where: { id: idParsed.id },
      data: { score: bodyParsed.score }
    });
    res.json(sale);
  } catch (e) {
    next(e);
  }
});
