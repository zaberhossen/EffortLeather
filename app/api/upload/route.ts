import { NextResponse, type NextRequest } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { uploadProductImage, IMAGE_TYPE_ERROR } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();

  let url: string | null;
  try {
    url = await uploadProductImage(formData.get("image"));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const status = message === IMAGE_TYPE_ERROR ? 400 : 500;
    return NextResponse.json({ error: message }, { status });
  }

  if (!url) {
    return NextResponse.json({ error: "No image provided" }, { status: 400 });
  }

  return NextResponse.json({ url }, { status: 201 });
}
