import { contactSchema } from "@/lib/contact";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = contactSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          errors: parsed.error.flatten().fieldErrors
        },
        { status: 400 }
      );
    }

    const { recaptchaToken, ...contactData } = parsed.data;
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;

    if (!secretKey) {
      console.warn("RECAPTCHA_SECRET_KEY is not configured.");
    } else {
      const verification = await fetch(
        "https://www.google.com/recaptcha/api/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: `secret=${encodeURIComponent(
            secretKey
          )}&response=${encodeURIComponent(recaptchaToken)}`
        }
      ).then((response) => response.json());

      if (!verification.success || verification.score < 0.5) {
        return NextResponse.json(
          {
            success: false,
            errors: {
              recaptchaToken: [
                "We could not verify you as human. Please retry the reCAPTCHA."
              ]
            }
          },
          { status: 400 }
        );
      }
    }

    // Placeholder for email/CRM integration.
    console.info("New contact submission:", contactData);

    return NextResponse.json({
      success: true,
      message:
        "Thank you for reaching out. Our concierge team will respond within 24 hours."
    });
  } catch (error) {
    console.error("Contact submission failed", error);
    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong while submitting your request. Please try again in a moment."
      },
      { status: 500 }
    );
  }
}
