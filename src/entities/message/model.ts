/** A paper boat on the In Memoriam wall (Firestore collection "messages"). */
export type Message = {
  id: string;
  text: string;
  name: string;
  createdAt: Date | null;
  likes: number;
};

export type NewMessage = { text: string; name: string };

export const MESSAGE_MAX_LENGTH = 500;
export const NAME_MAX_LENGTH = 60;
export const ANONYMOUS = "Anonymous";

export function validateMessage(input: NewMessage): string | null {
  const text = input.text.trim();
  if (!text) return "Write a few words first.";
  if (text.length > MESSAGE_MAX_LENGTH)
    return `Keep it under ${MESSAGE_MAX_LENGTH} characters.`;
  if (input.name.trim().length > NAME_MAX_LENGTH)
    return `Names can be up to ${NAME_MAX_LENGTH} characters.`;
  return null;
}

export function formatMessageDate(d: Date | null): string {
  if (!d) return "Just now";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
