import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { render } from "@react-email/render";
import EmailTemplate from './EmailTemplate'

const resend = new Resend(process.env.RESEND_API_KEY);

const emailBody = (from, to, subject, replyTo, html) => {
	return {
		from: from,
		to: to,
		subject: subject,
		replyTo: replyTo,
		html: html
	}
}

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();
		if (body.company && body.company.trim() !== "") return respond(false, "A bot sent this request.", null, 401);

		const html = await render(<EmailTemplate.Contact name={body.name} email={body.email} subject={body.subject} message={body.message}/>);

		const result = await resend.emails.send(emailBody(process.env.EMAIL_FROM, process.env.EMAIL_TO, body.subject, body.email, html));

		return NextResponse.json(
			{
				success: true,
				message: "Contact message received.",
				data: result,
			},
			{ status: 201 }
		);
	} catch (error) {
		console.error("POST /api/contact error:", error);

		return NextResponse.json(
		{
				success: false,
				message: "Something went wrong while sending the message.",
			},
			{ status: 500 }
		);
	}
}
