"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { inquirySummary, services, validateInquiry } from "@/lib/inquiry";

const initial = { name: "", phone: "", email: "", services: [], property: "", location: "", date: "", notes: "", website: "" };

export default function QuoteForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(null);
  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get("service");
    if (services.some((service) => service.name === selected)) {
      setForm((current) => ({ ...current, services: [selected] }));
    }
  }, []);
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const toggle = (name) => setForm({ ...form, services: form.services.includes(name) ? form.services.filter((item) => item !== name) : [...form.services, name] });
  const whatsappUrl = (data) => `https://wa.me/2349169138424?text=${encodeURIComponent(inquirySummary(data))}`;

  async function submit(event) {
    event.preventDefault();
    const result = validateInquiry(form);
    if (result.error) { setError(result.error); return; }
    setError("");
    setStatus("sending");
    try {
      const response = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const body = await response.json();
      if (!response.ok) { setError(body.error || "Something went wrong. Please try WhatsApp."); setStatus("idle"); return; }
      setSubmitted(result.data);
      setStatus("sent");
    } catch {
      setError("We couldn't connect. Please try again or send your details on WhatsApp.");
      setStatus("idle");
    }
  }

  function openWhatsApp() {
    const result = validateInquiry(form);
    if (result.error) { setError(result.error); return; }
    setError("");
    window.open(whatsappUrl(result.data), "_blank", "noopener,noreferrer");
  }

  if (status === "sent") return <div className="form-card confirmation" role="status"><CheckCircle2 size={40} /><h3>Thank you for reaching out.</h3><p>Your request has been sent. We'll review the details and aim to get back to you within 30–60 minutes during business hours.</p><a className="button button-dark" href={whatsappUrl(submitted)} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Send Details on WhatsApp</a><button type="button" className="form-reset" onClick={() => { setForm(initial); setSubmitted(null); setStatus("idle"); }}>Send another request</button></div>;

  return <form className="form-card" onSubmit={submit}>
    <div className="form-heading"><div><span>LET'S TALK CLEAN</span><h3>Request a free quote</h3></div><span className="form-star">✳</span></div>
    <p>Fill in the details below and we'll take it from there.</p>
    <div className="form-row"><label>YOUR NAME <span>*</span><input name="name" value={form.name} onChange={update} placeholder="Your full name" maxLength={100} required /></label><label>PHONE / WHATSAPP <span>*</span><input name="phone" type="tel" value={form.phone} onChange={update} placeholder="Your phone number" maxLength={25} required /></label></div>
    <label>EMAIL ADDRESS <span className="optional">(OPTIONAL)</span><input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" maxLength={254} /></label>
    <fieldset><legend>SERVICE(S) NEEDED <span>*</span></legend><div className="service-options">{services.map((service) => <label className="checkbox" key={service.name}><input type="checkbox" checked={form.services.includes(service.name)} onChange={() => toggle(service.name)} /><span>{service.name}</span></label>)}</div></fieldset>
    <div className="form-row"><label>PROPERTY TYPE / SIZE <span>*</span><input name="property" value={form.property} onChange={update} placeholder="e.g. 3-bed apartment" maxLength={150} required /></label><label>LOCATION / ESTATE <span>*</span><input name="location" value={form.location} onChange={update} placeholder="e.g. Ibeju Lekki" maxLength={150} required /></label></div>
    <label>PREFERRED DATE / URGENCY <span>*</span><input name="date" value={form.date} onChange={update} placeholder="e.g. Next week or as soon as possible" maxLength={100} required /></label>
    <label>ANYTHING ELSE? <span className="optional">(OPTIONAL)</span><textarea name="notes" value={form.notes} onChange={update} placeholder="Tell us a little more about your space..." maxLength={2000} rows={3} /></label>
    <label className="honeypot" aria-hidden="true">Website<input name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" /></label>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="button button-dark form-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending request..." : "Send My Quote Request"} <ArrowUpRight size={17} /></button>
    <button className="whatsapp-submit" type="button" onClick={openWhatsApp}><MessageCircle size={17} /> Send Details on WhatsApp</button>
    <p className="form-privacy">Your details are only used to respond to your inquiry.</p>
  </form>;
}
