// Google Sheet > Extensions > Apps Script mein paste karo
const PASSWORD = "";  // apna lamba password yahan likho

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const props = PropertiesService.getScriptProperties();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let opens = Number(props.getProperty("opens") || 0);
    if (d.type === "open") {
      props.setProperty("opens", String(opens + 1));
    } else if (d.type === "feedback") {
      const name = clean(d.name, 30), text = clean(d.text, 500);
      sheet.appendRow([new Date(), name, text]);
      props.setProperty("feedback", String(Number(props.getProperty("feedback") || 0) + 1));
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "TUMHARADOST: naya feedback", name + "\n" + text);
    } else if (d.type === "stats") {
      if (!PASSWORD || d.password !== PASSWORD) return reply({ ok: false });
      return reply({ ok: true, opens: opens, feedback: Number(props.getProperty("feedback") || 0) });
    }
    return reply({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// Sheet mein formula na chale, isliye
function clean(v, n) {
  const s = String(v || "").slice(0, n);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}