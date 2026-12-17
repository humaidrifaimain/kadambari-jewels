export const conciergeEmail = "inquiries@kadambari.com";

export function conciergeDraft(subject: string, body: string) {
  return `mailto:${conciergeEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
