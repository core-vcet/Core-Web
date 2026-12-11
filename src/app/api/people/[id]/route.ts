import { NextRequest, NextResponse } from "next/server";
import { getPublicMemberByIdOrUsername } from "@/services/member.service";

interface RouteParams {
  params: {
    id: string;
  };
}

export async function GET(_req: NextRequest, { params }: RouteParams) {
  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json(
        { error: "Username is required" },
        { status: 400 }
      );
    }

    const member = await getPublicMemberByIdOrUsername(id);
    if (!member) {
      return NextResponse.json(
        { error: "Member not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(member, {
      status: 200,
      headers: {
        "Cache-Control": "s-maxage=60, stale-while-revalidate",
      },
    });
  } catch (err) {
    console.error("[PersonDetailRoute] Error fetching member:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
