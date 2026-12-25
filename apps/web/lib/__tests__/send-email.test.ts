import assert from "node:assert/strict";
import { afterEach, it, mock } from "node:test";
import { sendEmail } from "../contact/send-email";

const EMAIL = {
  to: "owner@example.com",
  replyTo: "buyer@example.com",
  subject: "Paid but not opened",
  html: "<p>Paid</p>",
  text: "Paid",
};

afterEach(() => {
  mock.restoreAll();
  Reflect.deleteProperty(process.env, "RESEND_API_KEY");
});

it("sends an email's key along, so a repeat of it is not delivered twice", async () => {
  process.env.RESEND_API_KEY = "re_test";
  const send = mock.method(globalThis, "fetch", () =>
    Promise.resolve(new Response("{}")),
  );

  assert.equal(await sendEmail({ ...EMAIL, key: "unfulfilled/pay_1" }), "sent");
  assert.equal(await sendEmail(EMAIL), "sent");

  const keys = send.mock.calls.map((call) =>
    new Headers(call.arguments[1]?.headers).get("Idempotency-Key"),
  );
  assert.deepEqual(keys, ["unfulfilled/pay_1", null]);
});
