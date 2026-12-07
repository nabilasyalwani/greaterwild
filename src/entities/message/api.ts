import {
  addDoc,
  collection,
  doc,
  increment,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import { getDb, isFirebaseConfigured } from "@/shared/lib/firebase";
import { ANONYMOUS, type Message, type NewMessage } from "./model";

/**
 * The only code that talks to Firestore. Rules (firestore.rules) allow
 * creating a message and raising `likes` by exactly one; nothing else.
 */
const COLLECTION = "messages";

export const messagesAreLive = isFirebaseConfigured;

export function subscribeToMessages(
  onChange: (messages: Message[]) => void,
  onError: (error: Error) => void,
): () => void {
  const db = getDb();
  if (!db) return () => {};
  const q = query(
    collection(db, COLLECTION),
    orderBy("createdAt", "desc"),
    limit(120),
  );
  return onSnapshot(
    q,
    (snap) =>
      onChange(
        snap.docs.map((d) => {
          const data = d.data({ serverTimestamps: "estimate" });
          return {
            id: d.id,
            text: String(data.text ?? ""),
            name: String(data.name || ANONYMOUS),
            createdAt:
              data.createdAt instanceof Timestamp
                ? data.createdAt.toDate()
                : null,
            likes: Number(data.likes ?? 0),
          };
        }),
      ),
    onError,
  );
}

export async function addMessage(input: NewMessage): Promise<void> {
  const db = getDb();
  if (!db) throw new Error("The message wall is not connected yet.");
  await addDoc(collection(db, COLLECTION), {
    text: input.text.trim(),
    name: input.name.trim() || ANONYMOUS,
    createdAt: serverTimestamp(),
    likes: 0,
  });
}

export async function likeMessage(id: string): Promise<void> {
  const db = getDb();
  if (!db) return;
  await updateDoc(doc(db, COLLECTION, id), { likes: increment(1) });
}
