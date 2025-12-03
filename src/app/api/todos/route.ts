import { NextResponse } from "next/server";
import { db } from "@/db";
import { todos } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

// 1. GET: Fetch all
export async function GET() {
  const allTodos = await db.select().from(todos).orderBy(desc(todos.createdAt));

  return NextResponse.json(allTodos);
}

// 2. POST: Create
export async function POST(request: Request) {
  const body = await request.json();

  // .returning() immediately gives us back the object we just created
  const result = await db.insert(todos).values({ text: body.text }).returning();

  return NextResponse.json(result[0], { status: 201 });
}

// 3. PUT: Toggle Completed
export async function PUT(request: Request) {
  const body = await request.json();
  const { id, completed } = body;

  const updated = await db
    .update(todos)
    .set({ completed: completed })
    .where(eq(todos.id, id))
    .returning();

  return NextResponse.json(updated[0]);
}

// 4. DELETE: Remove
export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  await db.delete(todos).where(eq(todos.id, parseInt(id)));

  return NextResponse.json({ message: "Deleted" });
}
