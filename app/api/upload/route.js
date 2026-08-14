import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { uploadProductImage, IMAGE_TYPE_ERROR } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();

  let url;
  try {
    url = await uploadProductImage(formData.get("image"));
  } catch (error) {
    const status = error.message === IMAGE_TYPE_ERROR ? 400 : 500;
    return NextResponse.json({ error: error.message }, { status });
  }

  if (!url) {
    return NextResponse.json({ error: "No image provided" }, { status: 400 });
  }

  return NextResponse.json({ url }, { status: 201 });
}
