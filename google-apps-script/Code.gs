// Deploy as a web app that runs as the script owner. Only the Pages Function
// and this script's properties should have the shared CONTACT_SECRET.
const RECIPIENT = "hninkabyarlwinn@gmail.com";

function jsonResponse(result) {
  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const input = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("CONTACT_SECRET");
    if (!secret || secret.length < 32 || input.secret !== secret) {
      return jsonResponse({ ok: false, error: "unauthorized" });
    }

    const { name, email, message } = input;
    if (typeof name !== "string" || !name.trim() || name.length > 100 || /[\r\n]/.test(name) ||
        typeof email !== "string" || email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) ||
        typeof message !== "string" || !message.trim() || message.length > 4000) {
      return jsonResponse({ ok: false, error: "invalid" });
    }
    if (MailApp.getRemainingDailyQuota() < 1) {
      return jsonResponse({ ok: false, error: "quota" });
    }

    MailApp.sendEmail({
      to: RECIPIENT,
      replyTo: email,
      subject: "Portfolio inquiry from " + name,
      body: "Name: " + name + "\nEmail: " + email + "\n\n" + message,
    });
    return jsonResponse({ ok: true });
  } catch {
    return jsonResponse({ ok: false, error: "delivery" });
  }
}
