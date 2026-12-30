const MAX_BODY_BYTES = 16 * 1024;
const USERNAME_REGEX = /^[a-zA-Z0-9_.-]{3,24}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

export function methodNotAllowed(res, allowedMethods) {
  res.setHeader("Allow", allowedMethods.join(", "));
  sendJson(res, 405, { error: "Method not allowed" });
}

export async function readJsonBody(req) {
  // Vercel Node runtime may already parse JSON into req.body
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  if (typeof req.body === "string") {
    if (!req.body.trim()) return {};
    return JSON.parse(req.body);
  }

  return new Promise((resolve, reject) => {
    let bytes = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      bytes += chunk.length;
      if (bytes > MAX_BODY_BYTES) {
        reject(new Error("BODY_TOO_LARGE"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8").trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });
    req.on("error", reject);
  });
}

export function validateSignupInput(body) {
  const username = typeof body?.username === "string" ? body.username.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  const rawEmail = typeof body?.email === "string" ? body.email.trim() : "";

  if (!USERNAME_REGEX.test(username)) {
    return {
      error: "Username must be 3–24 characters (letters, numbers, _ . -).",
    };
  }
  if (password.length < 6 || password.length > 128) {
    return { error: "Password must be at least 6 characters long." };
  }

  let email = null;
  if (rawEmail.length > 0) {
    if (rawEmail.length > 255 || !EMAIL_REGEX.test(rawEmail)) {
      return { error: "Please enter a valid email address or leave it blank." };
    }
    email = rawEmail.toLowerCase();
  }

  return { username, password, email };
}

export function validateLoginInput(body) {
  const username = typeof body?.username === "string" ? body.username.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!username || !password) {
    return { error: "Enter both your username and password." };
  }
  return { username, password };
}
