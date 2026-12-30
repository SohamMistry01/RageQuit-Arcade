import { getSql, mergeScoresMap } from "./_lib/db.js";
import { createSessionToken, setSessionCookie, verifyPassword } from "./_lib/auth.js";
import { methodNotAllowed, readJsonBody, sendJson, validateLoginInput } from "./_lib/http.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return methodNotAllowed(res, ["POST"]);
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, err.message === "BODY_TOO_LARGE" ? 413 : 400, {
      error: "Invalid request payload.",
    });
  }

  const parsed = validateLoginInput(body);
  if (parsed.error) {
    return sendJson(res, 400, { error: parsed.error });
  }

  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, username, email, password_hash
      FROM users
      WHERE LOWER(username) = LOWER(${parsed.username})
      LIMIT 1
    `;

    const user = rows[0];
    if (!user) {
      return sendJson(res, 401, { error: "Invalid username or password." });
    }

    const valid = await verifyPassword(parsed.password, user.password_hash);
    if (!valid) {
      return sendJson(res, 401, { error: "Invalid username or password." });
    }

    const scores = await mergeScoresMap(sql, user.id, body?.localScores);
    const token = createSessionToken(user);
    setSessionCookie(req, res, token);

    return sendJson(res, 200, {
      user: {
        id: String(user.id),
        username: user.username,
        email: user.email || null,
      },
      scores,
    });
  } catch (err) {
    console.error("login error:", err?.message || err);
    return sendJson(res, 500, { error: "Could not log in right now." });
  }
}
