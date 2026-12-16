import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
dotenv.config()

const port = Number(process.env.SMTP_PORT || 587)
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
})

export async function sendEmail(to: string, subject: string, html: string, replyTo?: string) {
    if (!to) {
        throw new Error('Destination email is required')
    }

    await transporter.sendMail({
        from: process.env.SMTP_USER,
        to,
        replyTo,
        subject,
        html
    })
}

export async function sendAdminNotification(subject: string, html: string, replyTo?: string) {
    await sendEmail('9shila@gmail.com', subject, html, replyTo)
}