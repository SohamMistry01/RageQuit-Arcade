import { getSql, mergeScoresMap } from "./_lib/db.js";
import { createSessionToken, hashPassword, setSessionCookie } from "./_lib/auth.js";
import { methodNotAllowed, readJsonBody, sendJson, validateSignupInput } from "./_lib/http.js";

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

  const parsed = validateSignupInput(body);
  if (parsed.error) {
    return sendJson(res, 400, { error: parsed.error });
  }

  try {
    const sql = getSql();
    const existing = await sql`
      SELECT id FROM users WHERE LOWER(username) = LOWER(${parsed.username}) LIMIT 1
    `;
    if (existing.length > 0) {
      return sendJson(res, 409, { error: "That username is already taken." });
    }

    const passwordHash = await hashPassword(parsed.password);
    const inserted = await sql`
      INSERT INTO users (username, password_hash, email)
      VALUES (${parsed.username}, ${passwordHash}, ${parsed.email})
      RETURNING id, username, email
    `;

    const user = inserted[0];
    const scores = await mergeScoresMap(sql, user.id, body?.localScores);
    const token = createSessionToken(user);
    setSessionCookie(req, res, token);

    return sendJson(res, 201, {
      user: {
        id: String(user.id),
        username: user.username,
        email: user.email || null,
      },
      scores,
    });
  } catch (err) {
    if (err?.code === "23505") {
      return sendJson(res, 409, { error: "That username is already taken." });
    }
    console.error("signup error:", err?.message || err);
    return sendJson(res, 500, { error: "Could not create account right now." });
  }
}
