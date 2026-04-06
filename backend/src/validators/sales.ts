export type CreateSaleBody = {
  customer?: unknown;
  product?: unknown;
  amount?: unknown;
};

export type EvaluateBody = {
  score?: unknown;
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function parseCreateSale(body: CreateSaleBody): { ok: true; customer: string; product: string; amount: number } | { ok: false; error: string } {
  if (!isNonEmptyString(body.customer)) {
    return { ok: false, error: "customer is required" };
  }
  if (!isNonEmptyString(body.product)) {
    return { ok: false, error: "product is required" };
  }
  const raw = body.amount;
  const amount = typeof raw === "number" ? raw : typeof raw === "string" ? Number.parseFloat(raw) : NaN;
  if (!Number.isFinite(amount) || amount <= 0) {
    return { ok: false, error: "amount must be a number greater than 0" };
  }
  return {
    ok: true,
    customer: body.customer.trim(),
    product: body.product.trim(),
    amount
  };
}

export function parseEvaluate(body: EvaluateBody): { ok: true; score: number } | { ok: false; error: string } {
  const raw = body.score;
  const score = typeof raw === "number" ? raw : typeof raw === "string" ? Number.parseInt(raw, 10) : NaN;
  if (!Number.isInteger(score) || score < 1 || score > 5) {
    return { ok: false, error: "score must be an integer between 1 and 5" };
  }
  return { ok: true, score };
}

export function parseSaleId(param: string | undefined): { ok: true; id: number } | { ok: false; error: string } {
  if (param === undefined) {
    return { ok: false, error: "invalid sale id" };
  }
  const id = Number.parseInt(param, 10);
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, error: "invalid sale id" };
  }
  return { ok: true, id };
}
