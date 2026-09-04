import { config } from "@/data/config";
import { z } from "zod";

const Email = z.object({
  fullName: z.string().min(2, "Full name is invalid!"),
  email: z.string().email({ message: "Email is invalid!" }),
  message: z.string().min(5, "Message is too short!"),
});

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { success: zodSuccess, data: zodData, error: zodError } = Email.safeParse(body);
    
    if (!zodSuccess) {
      return Response.json({ error: zodError?.issues[0]?.message || "Invalid form data" }, { status: 400 });
    }

    return Response.json({ success: true, mailto: `mailto:${config.email}?subject=Portfolio Contact from ${encodeURIComponent(zodData.fullName)}&body=${encodeURIComponent(`Name: ${zodData.fullName}\nEmail: ${zodData.email}\n\nMessage:\n${zodData.message}`)}` });
  } catch (error) {
    return Response.json({ error: "Something went wrong!" }, { status: 500 });
  }
}
