'use server'

import { db } from '@/lib/db'
import { leads } from '@/lib/db/schema'

export type LeadState = {
  status: 'idle' | 'success' | 'error'
  message: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function submitLead(
  _prev: LeadState,
  formData: FormData,
): Promise<LeadState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const phone = String(formData.get('phone') ?? '').trim()
  const projectType = String(formData.get('projectType') ?? '').trim()
  const budget = String(formData.get('budget') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  if (!name || !email || !message) {
    return { status: 'error', message: 'Please fill in your name, email, and project details.' }
  }
  if (!EMAIL_RE.test(email)) {
    return { status: 'error', message: 'Please enter a valid email address.' }
  }

  try {
    await db.insert(leads).values({
      name,
      email,
      phone: phone || null,
      projectType: projectType || null,
      budget: budget || null,
      message,
    })
    return {
      status: 'success',
      message: "Thank you. Our team will reach out within one business day to start bringing your vision to life.",
    }
  } catch (error) {
    console.error('[submitLead] error:', error)
    return {
      status: 'error',
      message: 'Something went wrong while submitting. Please try again.',
    }
  }
}
