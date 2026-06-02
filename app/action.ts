"use server";

import { prisma } from "@/app/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getRuns() {
  return prisma.run.findMany({
    include: { comments: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getRun(id: number) {
  return prisma.run.findUnique({
    where: { id },
    include: { comments: true },
  });
}

export async function createRun(data: {
  date: string;
  distanceKm: number;
  durationMin: number;
  avgPaceMinPerKm: number;
  category: string;
}) {
  await prisma.run.create({ data });
  revalidatePath("/items");
}

export async function deleteRun(id: number) {
  await prisma.run.delete({ where: { id } });
  revalidatePath("/items");
}
