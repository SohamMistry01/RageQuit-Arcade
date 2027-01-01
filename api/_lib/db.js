import { neon } from "@neondatabase/serverless";

export const ALLOWED_GAMES = new Set([
  "flappy_bird",
  "cricket_sapiens",
  "mindstorm_math",
  "zombiescape",
  "sharkwake",
]);

export const MAX_VALID_SCORE = 1_000_000;

let cachedSql = null;

export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL environment variable is not set");
  }
  if (!cachedSql) {
    cachedSql = neon(url);
  }
  return cachedSql;
}

export function sanitizeScoresObject(raw) {
  const clean = {};
  if (!raw || typeof raw !== "object") return clean;
  for (const [gameId, value] of Object.entries(raw)) {
    if (!ALLOWED_GAMES.has(gameId)) continue;
    const n = Number(value);
    if (Number.isInteger(n) && n > 0 && n <= MAX_VALID_SCORE) {
      clean[gameId] = n;
    }
  }
  return clean;
}

export async function getScoresMap(sql, userId) {
  const rows = await sql`
    SELECT game_id, best_score
    FROM high_scores
    WHERE user_id = ${userId}
  `;
  const scores = {
    flappy_bird: 0,
    cricket_sapiens: 0,
    mindstorm_math: 0,
    zombiescape: 0,
    sharkwake: 0,
  };
  for (const row of rows) {
    if (ALLOWED_GAMES.has(row.game_id)) {
      scores[row.game_id] = Number(row.best_score) || 0;
    }
  }
  return scores;
}

export async function upsertHighScore(sql, userId, gameId, score) {
  const rows = await sql`
    INSERT INTO high_scores (user_id, game_id, best_score, updated_at)
    VALUES (${userId}, ${gameId}, ${score}, NOW())
    ON CONFLICT (user_id, game_id) DO UPDATE
      SET best_score = GREATEST(high_scores.best_score, EXCLUDED.best_score),
          updated_at = CASE
            WHEN EXCLUDED.best_score > high_scores.best_score THEN NOW()
            ELSE high_scores.updated_at
          END
    RETURNING best_score
  `;
  return Number(rows[0]?.best_score) || score;
}

export async function mergeScoresMap(sql, userId, rawScores) {
  const clean = sanitizeScoresObject(rawScores);
  for (const [gameId, score] of Object.entries(clean)) {
    await upsertHighScore(sql, userId, gameId, score);
  }
  return getScoresMap(sql, userId);
}
