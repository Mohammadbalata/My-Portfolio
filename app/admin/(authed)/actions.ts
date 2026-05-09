"use server";

import { revalidatePath } from "next/cache";
import {
  deleteSubmission as dbDelete,
  markRead as dbMarkRead,
  markUnread as dbMarkUnread,
} from "@/lib/db";

function parseId(formData: FormData): number {
  const raw = formData.get("id");
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) throw new Error("Invalid id");
  return id;
}

export async function markReadAction(formData: FormData) {
  await dbMarkRead(parseId(formData));
  revalidatePath("/admin");
}

export async function markUnreadAction(formData: FormData) {
  await dbMarkUnread(parseId(formData));
  revalidatePath("/admin");
}

export async function deleteAction(formData: FormData) {
  await dbDelete(parseId(formData));
  revalidatePath("/admin");
}
