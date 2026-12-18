export const conciergeEmail = "rashantha.devanesan@gmail.com";

export function conciergeDraft(subject: string, body: string) {
  return `mailto:${conciergeEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
