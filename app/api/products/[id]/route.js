import { NextResponse } from "next/server";
import { getProductById, updateProduct, deleteProduct } from "@/lib/products";
import { isAuthenticated } from "@/lib/auth";
import { removeImageIfUnused } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  const product = await getProductById(params.id);
  if (!product) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(product);
}

export async function PUT(request, { params }) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const product = await updateProduct(params.id, body);
  if (!product) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(product);
}

export async function DELETE(request, { params }) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const existing = await getProductById(params.id);
  const deleted = await deleteProduct(params.id);
  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (existing?.image) {
    await removeImageIfUnused(existing.image, params.id);
  }

  return NextResponse.json({ success: true });
}
