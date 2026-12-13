import { NextResponse } from "next/server";
import { getSiteData } from "@/lib/data";

export const revalidate = 300;

// /cv always sends visitors to the newest CV you uploaded, so shared links never go stale.
export async function GET(request: Request) {
  const { settings } = await getSiteData();
  const url = settings.cv_url as string | undefined;
  const target = url ? new URL(url, request.url) : new URL("/#contact", request.url);
  return NextResponse.redirect(target, 307);
}
