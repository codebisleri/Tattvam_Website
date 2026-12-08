"use client";

import { useState } from "react";

export default function ConsultationForm({ compact=false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }
  if (sent) return <div className="form-success"><strong>Thank you for reaching out.</strong><p>Your demo enquiry has been recorded locally. This website does not send data to the clinic.</p><button type="button" onClick={() => setSent(false)}>Send another enquiry</button></div>;
  return <form className={compact ? "consult-form compact" : "consult-form"} onSubmit={submit}>
    <div className="form-row"><label>Full name<input name="name" required placeholder="Your name" /></label><label>Phone number<input name="phone" required type="tel" placeholder="Your phone number" /></label></div>
    <div className="form-row"><label>Email address<input name="email" type="email" placeholder="you@example.com" /></label><label>Preferred consultation<select name="consultation" defaultValue=""><option value="" disabled>Select a service</option><option>Ayurveda Consultation</option><option>Panchakarma</option><option>Pranic Healing</option><option>Counselling</option><option>Online Therapeutic Yoga</option></select></label></div>
    <label>How can we support you?<textarea name="message" required rows={4} placeholder="Share a brief overview of your wellbeing goals" /></label>
    <button className="button button-dark" type="submit">Submit Demo Enquiry</button>
  </form>;
}
