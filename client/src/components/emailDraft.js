const inbox = 'hello@verendal.com';

export function openDraft(subject, lines) {
  const body = lines.join('\n').replace(/\r?\n/g, '\r\n');
  const link = document.createElement('a');
  link.href = 'mailto:' + inbox + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  document.body.append(link);
  link.click();
  link.remove();
  return body;
}
