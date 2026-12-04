import { NextResponse, type NextRequest } from "next/server";
import { getProductById, updateProduct, deleteProduct } from "@/lib/products";
import { isAuthenticated } from "@/lib/auth";
import { removeImageIfUnused } from "@/lib/storage";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(product);
}

export async function PUT(request: NextRequest, { params }: Context) {
  const { id } = await params;
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const product = await updateProduct(id, body);
  if (!product) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(product);
}

export async function DELETE(_request: NextRequest, { params }: Context) {
  const { id } = await params;
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const existing = await getProductById(id);
  const deleted = await deleteProduct(id);
  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (existing?.image) {
    await removeImageIfUnused(existing.image, id);
  }

  return NextResponse.json({ success: true });
}
