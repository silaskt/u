import { NextRequest, NextResponse } from 'next/server'
import mongoose from 'mongoose'
import Contact from '@/app/model/Contact'
import { sendAdminNotification } from '@/app/utils/mailer'

const CONTACT_METHODS = ['Email', 'Phone', 'WhatsApp', 'LinkedIn'] as const

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function escapeHtml(value: string) {
    const entities: Record<string, string> = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }

    return value.replace(/[&<>"']/g, (character) => entities[character] || character)
}

function readText(value: unknown) {
    return typeof value === 'string' ? value.trim() : ''
}

export async function POST(request: NextRequest) {
    let body: unknown

    try {
        body = await request.json()
    } catch {
        return NextResponse.json({ error: 'Request body must be valid JSON.' }, { status: 400 })
    }

    if (!isRecord(body)) {
        return NextResponse.json({ error: 'A contact form submission is required.' }, { status: 400 })
    }

    const name = readText(body.name)
    const email = readText(body.email)
    const preferredContact = readText(body.preferredContact) || 'Email'
    const contactInfo = readText(body.contactInfo)
    const subject = readText(body.subject).replace(/[\r\n]+/g, ' ')
    const description = readText(body.description || body.message)

    if (!name || !email || !subject || !description) {
        return NextResponse.json(
            { error: 'Name, email, subject, and message are required.' },
            { status: 400 }
        )
    }

    if (
        name.length > 120 ||
        email.length > 254 ||
        preferredContact.length > 20 ||
        contactInfo.length > 300 ||
        subject.length > 200 ||
        description.length > 5000
    ) {
        return NextResponse.json({ error: 'One or more fields exceed the allowed length.' }, { status: 400 })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 })
    }

    if (!(CONTACT_METHODS as readonly string[]).includes(preferredContact)) {
        return NextResponse.json({ error: 'Choose a valid preferred contact method.' }, { status: 400 })
    }

    if (preferredContact !== 'Email' && !contactInfo) {
        return NextResponse.json({ error: 'Contact details are required for your selected contact method.' }, { status: 400 })
    }

    if (
        preferredContact === 'LinkedIn' &&
        !/^https?:\/\/(www\.)?linkedin\.com\/in\/[\w-]+\/?$/.test(contactInfo)
    ) {
        return NextResponse.json({ error: 'Enter a valid LinkedIn profile URL.' }, { status: 400 })
    }

    const safeDescription = escapeHtml(description).replace(/\r?\n/g, '<br>')
    const html = `<h2>New portfolio contact message</h2>
        <dl>
            <dt><strong>Name</strong></dt><dd>${escapeHtml(name)}</dd>
            <dt><strong>Email</strong></dt><dd>${escapeHtml(email)}</dd>
            <dt><strong>Preferred contact</strong></dt><dd>${escapeHtml(preferredContact)}</dd>
            <dt><strong>Contact details</strong></dt><dd>${escapeHtml(contactInfo || 'Not provided')}</dd>
            <dt><strong>Subject</strong></dt><dd>${escapeHtml(subject)}</dd>
        </dl>
        <p><strong>Message</strong></p><p>${safeDescription}</p>`

    try {
        await sendAdminNotification(`Portfolio inquiry: ${subject}`, html, email)
    } catch (error) {
        console.error('Failed to forward portfolio contact message by email:', error)
        return NextResponse.json(
            { error: 'Your message could not be emailed right now. Please try again or email 9shila@gmail.com directly.' },
            { status: 503 }
        )
    }

    try {
        const mongoUri = process.env.MONGODB_URI
        if (!mongoUri) {
            throw new Error('MONGODB_URI is not configured')
        }
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(mongoUri)
        }

        const contact = await Contact.create({
            name,
            email,
            preferredContact,
            contactInfo,
            subject,
            description,
            anonymous: false
        })

        return NextResponse.json(
            { success: true, message: 'Your message was emailed successfully.', id: contact._id },
            { status: 201 }
        )
    } catch (error) {
        console.error('Message was emailed but could not be saved to the contact inbox:', error)
        return NextResponse.json(
            {
                success: true,
                persisted: false,
                message: 'Your message was emailed successfully, but could not be saved to the contact inbox.'
            },
            { status: 201 }
        )
    }
}
