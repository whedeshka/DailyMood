import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "./firebase";

export type DayEntry = {
  date: string;
  rating: number | null;
  note?: string;
};

function requireDb() {
  if (!db) throw new Error("Firebase не настроен. Заполни переменные NEXT_PUBLIC_FIREBASE_* в .env.local.");
  return db;
}

function validateDate(date: string) {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(date)) throw new Error("Дата должна быть в формате YYYY-MM-DD.");
}

export async function saveDayEntry(uid: string, entry: DayEntry): Promise<void> {
  validateDate(entry.date);
  if (!uid) throw new Error("Нужен авторизованный пользователь.");
  if (entry.rating !== null && (!Number.isInteger(entry.rating) || entry.rating < 1 || entry.rating > 12)) {
    throw new Error("Оценка должна быть числом от 1 до 12.");
  }
  const ref = doc(requireDb(), "users", uid, "days", entry.date);
  await setDoc(ref, { ...entry, updatedAt: serverTimestamp() }, { merge: true });
}

export async function getDayEntry(uid: string, date: string): Promise<DayEntry | null> {
  validateDate(date);
  if (!uid) throw new Error("Нужен авторизованный пользователь.");
  const snapshot = await getDoc(doc(requireDb(), "users", uid, "days", date));
  return snapshot.exists() ? (snapshot.data() as DayEntry) : null;
}
