const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

export function enquiryEmail({ name, email, company, topic, phone, budget, message }) {
  const rows = [
    ['Name', name], ['Work email', email], ['Company', company],
    ['Phone', phone], ['Budget', budget], ['Permission to reply', 'Yes'],
  ].filter(([, value]) => value);
  const subject = 'New ' + topic + ' enquiry from ' + name;
  const text = [
    subject, '', ...rows.map(([label, value]) => label + ': ' + value),
    '', 'Project details', message, '', 'Reply to this email to contact ' + name + '.',
  ].join('\n');
  const reply = 'mailto:' + encodeURIComponent(email).replace('%40', '@') +
    '?subject=' + encodeURIComponent('Your ' + topic + ' project with Verendal');
  const html = `<!doctype html><html lang="en"><body style="margin:0;background:#f1f5fb;color:#0b203b;font:16px/1.5 Arial,sans-serif">
    <div style="max-width:600px;margin:20px auto;background:white;border:1px solid #dae3ee;border-radius:16px;overflow:hidden">
      <div style="padding:24px;background:#000d1d;color:white">
        <strong style="letter-spacing:3px;font-size:14px">VERENDAL</strong>
        <h1 style="font-size:24px;margin:16px 0 0">New project enquiry</h1>
        <div style="color:#91c5ff">${escapeHtml(topic)}</div>
      </div>
      <div style="padding:24px;overflow-wrap:anywhere">
        <table width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed;font:15px/1.5 Arial,sans-serif;color:#0b203b">
          ${rows.map(([label, value]) => `<tr>
            <th scope="row" align="left" valign="top" width="38%" style="padding:9px 8px 9px 0;color:#50647e;border-bottom:1px solid #e5ecf4">${label}</th>
            <td valign="top" style="word-break:break-word;padding:9px 0;border-bottom:1px solid #e5ecf4">${escapeHtml(value)}</td>
          </tr>`).join('')}
        </table>
        <h2 style="font-size:18px;margin:24px 0 8px">Project details</h2>
        <div style="word-break:break-word">${escapeHtml(message).replace(/\r?\n/g,'<br>')}</div>
        <p style="margin:26px 0 12px"><a href="${escapeHtml(reply)}" style="display:inline-block;padding:12px 22px;background:#065fd4;border-radius:24px;color:white;font-weight:bold;text-decoration:none">Reply to client</a></p>
        <div style="color:#50647e;font-size:13px">You can also use Reply to contact the client directly.</div>
      </div>
    </div>
  </body></html>`;
  return { subject, text, html };
}
