import { NextResponse } from "next/server";
import { leadFormSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = leadFormSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { success: false, errors: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const leadData = {
      id: "lead_" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
      ...result.data,
      created_at: new Date().toISOString(),
      source: body.source || "landing_page_v1",
      campaign: body.campaign || "modul_2_organic_seo",
    };

    // If Supabase credentials are configured in process.env
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      try {
        const { createClient } = await import("@supabase/supabase-js");
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL,
          process.env.SUPABASE_SERVICE_ROLE_KEY
        );
        const { error } = await supabase.from("leads").insert([leadData]);
        if (error) {
          console.error("[Supabase Error]", error);
        }
      } catch (err) {
        console.error("[Supabase Connect Error]", err);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Pendaftaran berhasil! Free Starter Kit kamu siap digunakan.",
      lead: leadData,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan pada server. Coba lagi." },
      { status: 500 }
    );
  }
}
