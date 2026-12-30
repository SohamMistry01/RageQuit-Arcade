import { getScoresMap, getSql } from "./_lib/db.js";
import { clearSessionCookie, readSession } from "./_lib/auth.js";
import { methodNotAllowed, sendJson } from "./_lib/http.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return methodNotAllowed(res, ["GET"]);
  }

  const session = readSession(req);
  if (!session) {
    return sendJson(res, 200, { user: null, scores: {} });
  }

  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, username, email
      FROM users
      WHERE id = ${session.uid}
      LIMIT 1
    `;
    const user = rows[0];
    if (!user) {
      clearSessionCookie(req, res);
      return sendJson(res, 200, { user: null, scores: {} });
    }

    const scores = await getScoresMap(sql, user.id);
    return sendJson(res, 200, {
      user: {
        id: String(user.id),
        username: user.username,
        email: user.email || null,
      },
      scores,
    });
  } catch (err) {
    console.error("me error:", err?.message || err);
    return sendJson(res, 500, { error: "Could not load account data." });
  }
}
