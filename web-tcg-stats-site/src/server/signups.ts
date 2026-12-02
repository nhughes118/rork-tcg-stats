import { DurableObject, env } from "cloudflare:workers";

// Stores every early-access signup from the Start page. Each submission is saved
// first, then emailed to the owner; a failed email never fails the submit — the
// alarm re-sends rows that are not yet marked emailed.
export class SignupsStore extends DurableObject {
  private sql = this.ctx.storage.sql;

  constructor(ctx: DurableObjectState, env: Cloudflare.Env) {
    super(ctx, env);
    this.sql.exec(
      "CREATE TABLE IF NOT EXISTS signups (" +
        "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
        "email TEXT NOT NULL UNIQUE, " +
        "created_at TEXT NOT NULL DEFAULT (datetime('now')), " +
        "emailed INTEGER NOT NULL DEFAULT 0, " +
        "error TEXT)",
    );
  }

  async submit(email: string): Promise<{ id: number; duplicate: boolean }> {
    const existing = this.sql.exec("SELECT id, emailed FROM signups WHERE email = ?", email).toArray();
    if (existing.length > 0) {
      const row = existing[0] as { id: number | bigint; emailed: number | bigint };
      // Make sure an earlier failed email still gets retried.
      if (Number(row.emailed) === 0) await this.ctx.storage.setAlarm(Date.now() + 60_000);
      return { id: Number(row.id), duplicate: true };
    }
    this.sql.exec("INSERT INTO signups (email) VALUES (?)", email);
    const saved = this.sql.exec("SELECT id FROM signups WHERE email = ?", email).toArray();
    const id = Number((saved[0] as { id: number | bigint }).id);
    await this.ctx.storage.setAlarm(Date.now() + 60_000);
    void this.deliver(id, email);
    return { id, duplicate: false };
  }

  // Re-send every submission the owner has not been emailed about yet.
  override async alarm(): Promise<void> {
    const pending = this.sql.exec("SELECT id, email FROM signups WHERE emailed = 0 LIMIT 50").toArray();
    for (const row of pending) {
      const r = row as { id: number | bigint; email: string };
      await this.deliver(Number(r.id), String(r.email));
    }
  }

  private async deliver(id: number, email: string): Promise<void> {
    const toolkitUrl = env.EXPO_PUBLIC_TOOLKIT_URL;
    const key = env.EXPO_PUBLIC_RORK_TOOLKIT_SECRET_KEY;
    if (typeof toolkitUrl !== "string" || toolkitUrl === "" || typeof key !== "string" || key === "") {
      this.sql.exec("UPDATE signups SET error = 'email not configured' WHERE id = ?", id);
      return;
    }
    try {
      const res = await fetch(`${toolkitUrl}/v2/email/form-submission`, {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({
          form: "TCG Stats website — early access signups",
          fields: [{ label: "Email", value: email }],
        }),
      });
      if (res.ok) {
        this.sql.exec("UPDATE signups SET emailed = 1, error = NULL WHERE id = ?", id);
      } else {
        this.sql.exec("UPDATE signups SET error = ? WHERE id = ?", `email failed: HTTP ${res.status}`, id);
      }
    } catch (err) {
      this.sql.exec("UPDATE signups SET error = ? WHERE id = ?", `email failed: ${String(err).slice(0, 200)}`, id);
    }
  }
}
