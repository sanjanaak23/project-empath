/* backend/api/sanctuary/join/route.ts
 * POST /api/sanctuary/join
 * Returns: { roomId: string }
 * Assigns visitor to an available in-memory room channel.
 * Rooms expire after SESSION_MS + 60s. No persistence — ephemeral by design.
 */

import { NextResponse } from 'next/server';

const ROOM_SIZE   = 5;
const SESSION_MS  = 15 * 60 * 1000; // 15 minutes

interface RoomMeta { count: number; createdAt: number; }

// In-process map — survives hot-reloads, resets on deploy (intentional)
const rooms = new Map<string, RoomMeta>();

function pruneExpired() {
  const now = Date.now();
  for (const [id, meta] of rooms.entries()) {
    if (now - meta.createdAt > SESSION_MS + 60_000) rooms.delete(id);
  }
}

function findOrCreateRoom(): string {
  pruneExpired();
  for (const [id, meta] of rooms.entries()) {
    if (meta.count < ROOM_SIZE) {
      meta.count++;
      return id;
    }
  }
  const id = `sanctuary-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  rooms.set(id, { count: 1, createdAt: Date.now() });
  return id;
}

export async function POST() {
  const roomId = findOrCreateRoom();
  return NextResponse.json({ roomId });
}