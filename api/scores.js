import {
  ALLOWED_GAMES,
  MAX_VALID_SCORE,
  getScoresMap,
  getSql,
  upsertHighScore,
} from "./_lib/db.js";
import { readSession } from "./_lib/auth.js";
import { methodNotAllowed, readJsonBody, sendJson } from "./_lib/http.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return methodNotAllowed(res, ["POST"]);
  }

  const session = readSession(req);
  if (!session) {
    return sendJson(res, 401, { error: "Please log in to save high scores." });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, err.message === "BODY_TOO_LARGE" ? 413 : 400, {
      error: "Invalid request payload.",
    });
  }

  const gameId = typeof body?.gameId === "string" ? body.gameId.trim() : "";
  const score = Number(body?.score);

  if (!ALLOWED_GAMES.has(gameId)) {
    return sendJson(res, 400, { error: "Unknown game." });
  }
  if (!Number.isInteger(score) || score < 0 || score > MAX_VALID_SCORE) {
    return sendJson(res, 400, { error: "Invalid score value." });
  }

  try {
    const sql = getSql();
    const bestScore = await upsertHighScore(sql, session.uid, gameId, score);
    const scores = await getScoresMap(sql, session.uid);
    return sendJson(res, 200, { gameId, bestScore, scores });
  } catch (err) {
    console.error("scores error:", err?.message || err);
    return sendJson(res, 500, { error: "Could not save high score." });
  }
}
