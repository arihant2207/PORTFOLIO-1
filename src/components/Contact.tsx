'use client';

import { useState, type FormEvent } from 'react';
import { FileText, Mail, Github, Linkedin, Copy, Check, ArrowRight, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');

  const email = 'arihantjain7106@gmail.com';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;

    const trimmedName = name.trim();
    const trimmedEmail = emailInput.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setStatus('error');
      setFeedback('Please fill in all fields before sending.');
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          website,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        setStatus('error');
        setFeedback("Unable to send your message right now. Please try again.");
        return;
      }

      setStatus('success');
      setFeedback("Your message has been sent successfully. I'll get back to you soon.");
      setName('');
      setEmailInput('');
      setSubject('');
      setMessage('');
      setWebsite('');
    } catch {
      setStatus('error');
      setFeedback("Unable to send your message right now. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-28 md:py-36 relative overflow-hidden">
      {/* Achievements bottom line / transition to Contact */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/[0.14] pointer-events-none z-0" />

      {/* Contact Top Intersection Nodes */}
      <div className="absolute top-0 left-[4%] w-[5px] h-[5px] -translate-x-1/2 -translate-y-1/2 bg-white/[0.22] border border-white/[0.1] pointer-events-none z-0" />
      <div className="absolute top-0 left-[18%] xl:left-[calc(50%-640px)] w-[5px] h-[5px] -translate-x-1/2 -translate-y-1/2 bg-white/[0.22] border border-white/[0.1] pointer-events-none z-0" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[5px] h-[5px] bg-white/[0.22] border border-white/[0.1] pointer-events-none z-0" />
      <div className="absolute top-0 right-[18%] xl:right-[calc(50%-640px)] w-[5px] h-[5px] translate-x-1/2 -translate-y-1/2 bg-white/[0.22] border border-white/[0.1] pointer-events-none z-0" />
      <div className="absolute top-0 right-[4%] w-[5px] h-[5px] translate-x-1/2 -translate-y-1/2 bg-white/[0.22] border border-white/[0.1] pointer-events-none z-0" />

      {/* Decorative Blob (Slightly warmer orange accent) */}
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-orange-600/[0.045] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Resume Download Column (Left) */}
          <div className="lg:col-span-5 flex flex-col justify-between" id="resume">
            <div className="mb-8">
              <span className="text-xs font-mono tracking-widest text-orange-primary uppercase mb-2">05 / Resume</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight">
                Curriculum Vitae
              </h2>
              <div className="w-12 h-[2px] bg-gradient-to-r from-orange-primary to-orange-secondary mt-4 rounded-full" />
              <p className="text-[#CBD5E1] text-sm sm:text-base leading-relaxed mt-6">
                Explore a detailed breakdown of my academic qualifications, projects, certifications, and developer toolkit in a print-ready format.
              </p>
            </div>

            {/* Resume Card Graphic */}
            <div className="relative overflow-hidden bg-[#080808]/90 backdrop-blur-sm border border-[rgba(255,107,0,0.2)] hover:border-[#FF6B00] rounded-[24px] p-[28px] flex flex-col shadow-[0_4px_20px_rgba(255,107,0,0.03)] hover:shadow-[0_10px_30px_rgba(255,107,0,0.15)] transition-all duration-300 hover:-translate-y-1 group">
              {/* Dot Grid Background Overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none z-0" />
              
              <div className="absolute top-0 right-0 p-4 opacity-[0.02] group-hover:opacity-[0.08] transition-opacity duration-300 z-0">
                <FileText className="w-40 h-40 text-orange-primary" />
              </div>

              <div className="relative z-10 flex flex-col gap-5">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 rounded-xl bg-[#0A0A0A] border border-[rgba(255,107,0,0.25)] text-white shadow-[0_0_12px_rgba(255,107,0,0.15)] group-hover:shadow-[0_0_16px_rgba(255,107,0,0.3)] transition-all duration-300">
                      <FileText className="w-5 h-5 text-white" strokeWidth={2} />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-widest block leading-none">RESUME PROFILE</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#F8FAFC]">Arihant Jain Resume</h3>
                </div>

                {/* Action */}
                <div>
                  <a
                    href="/resume/Arihant-Jain-Resume.pdf"
                    download="Arihant-Jain-Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex items-center justify-center gap-2 w-full py-4 rounded-xl text-xs font-bold tracking-widest uppercase text-white bg-gradient-to-r from-orange-primary to-orange-secondary hover:opacity-95 transition-all duration-300 shadow-[0_0_15px_rgba(255,107,0,0.12)] cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Download Resume</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Column (Right) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="mb-8">
              <span className="text-xs font-mono tracking-widest text-orange-secondary uppercase mb-2">06 / Connect</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F8FAFC] tracking-tight">
                Let&apos;s Build Something
              </h2>
              <div className="w-12 h-[2px] bg-gradient-to-r from-orange-primary to-orange-secondary mt-4 rounded-full" />
              <p className="text-[#CBD5E1] text-sm sm:text-base leading-relaxed mt-6">
                Whether you have an interesting job opening, a project idea, or just want to chat about AI/ML or Cloud architectures, my inbox is always open.
              </p>
            </div>

            {/* Contact Form Card */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative overflow-hidden bg-[#080808]/90 backdrop-blur-sm border border-[rgba(255,107,0,0.2)] hover:border-[rgba(255,107,0,0.4)] rounded-[24px] p-6 sm:p-[28px] shadow-[0_4px_20px_rgba(255,107,0,0.03)] transition-all duration-300"
            >
              {/* Dot Grid Background Overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none z-0" />

              {/* Honeypot field for spam protection */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="relative z-10 space-y-5">
                {/* Name and Email side-by-side on desktop, stacked on mobile */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="text-[11px] font-mono font-semibold tracking-widest text-[#94A3B8] uppercase"
                    >
                      NAME
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Hiring Manager"
                      disabled={status === 'loading'}
                      className="w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border border-[rgba(255,107,0,0.2)] focus:border-[#FF6B00] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors disabled:opacity-60"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="text-[11px] font-mono font-semibold tracking-widest text-[#94A3B8] uppercase"
                    >
                      EMAIL
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="you@company.com"
                      disabled={status === 'loading'}
                      className="w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border border-[rgba(255,107,0,0.2)] focus:border-[#FF6B00] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors disabled:opacity-60"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-subject"
                    className="text-[11px] font-mono font-semibold tracking-widest text-[#94A3B8] uppercase"
                  >
                    SUBJECT
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={200}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="AI/ML Engineer Role or Project Collaboration"
                    disabled={status === 'loading'}
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border border-[rgba(255,107,0,0.2)] focus:border-[#FF6B00] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors disabled:opacity-60"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-message"
                    className="text-[11px] font-mono font-semibold tracking-widest text-[#94A3B8] uppercase"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    maxLength={5000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, engineering problem space, or timeline..."
                    disabled={status === 'loading'}
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border border-[rgba(255,107,0,0.2)] focus:border-[#FF6B00] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors resize-y min-h-[120px] disabled:opacity-60"
                  />
                </div>

                {/* Feedback Banner */}
                {status === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{feedback}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{feedback}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="group relative flex items-center justify-center gap-2 w-full py-4 rounded-xl text-xs font-bold tracking-widest uppercase text-white bg-gradient-to-r from-orange-primary to-orange-secondary hover:opacity-95 transition-all duration-300 shadow-[0_0_15px_rgba(255,107,0,0.12)] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Direct Contact Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
          {/* Email Card with Copy Trigger */}
          <div
            onClick={copyToClipboard}
            className="relative overflow-hidden bg-[#080808]/90 backdrop-blur-sm border border-[rgba(255,107,0,0.2)] hover:border-[#FF6B00] rounded-[24px] p-6 flex items-center justify-between gap-3 shadow-[0_4px_20px_rgba(255,107,0,0.03)] hover:shadow-[0_10px_30px_rgba(255,107,0,0.15)] transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
          >
            {/* Dot Grid Background Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none z-0" />

            <div className="flex items-center gap-3.5 min-w-0 relative z-10">
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[rgba(255,107,0,0.25)] text-white shadow-[0_0_12px_rgba(255,107,0,0.15)] group-hover:shadow-[0_0_16px_rgba(255,107,0,0.3)] transition-all duration-300 shrink-0">
                <Mail className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-wider block">EMAIL</span>
                <span className="text-[#F8FAFC] text-xs sm:text-sm font-bold font-mono tracking-wide truncate block">{email}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/6 group-hover:border-orange-primary/25 text-[#94A3B8] group-hover:text-white transition-all relative z-10 shrink-0">
              {copied ? <Check className="w-4 h-4 text-emerald-400 animate-scale" /> : <Copy className="w-4 h-4" />}
            </div>
          </div>

          {/* GitHub Card */}
          <a
            href="https://github.com/arihant2207"
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden bg-[#080808]/90 backdrop-blur-sm border border-[rgba(255,107,0,0.2)] hover:border-[#FF6B00] rounded-[24px] p-6 flex items-center justify-between gap-3 shadow-[0_4px_20px_rgba(255,107,0,0.03)] hover:shadow-[0_10px_30px_rgba(255,107,0,0.15)] transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
          >
            {/* Dot Grid Background Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none z-0" />

            <div className="flex items-center gap-3.5 min-w-0 relative z-10">
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[rgba(255,107,0,0.25)] text-white shadow-[0_0_12px_rgba(255,107,0,0.15)] group-hover:shadow-[0_0_16px_rgba(255,107,0,0.3)] transition-all duration-300 shrink-0">
                <Github className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-wider block">GITHUB</span>
                <span className="text-[#F8FAFC] text-xs sm:text-sm font-bold font-mono truncate block">github.com/arihant2207</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/6 group-hover:border-orange-primary/25 text-[#94A3B8] group-hover:text-white transition-all relative z-10 shrink-0">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>

          {/* LinkedIn Card */}
          <a
            href="https://linkedin.com/in/arihant-j-40530b2b1"
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden bg-[#080808]/90 backdrop-blur-sm border border-[rgba(255,107,0,0.2)] hover:border-[#FF6B00] rounded-[24px] p-6 flex items-center justify-between gap-3 shadow-[0_4px_20px_rgba(255,107,0,0.03)] hover:shadow-[0_10px_30px_rgba(255,107,0,0.15)] transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
          >
            {/* Dot Grid Background Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none z-0" />

            <div className="flex items-center gap-3.5 min-w-0 relative z-10">
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[rgba(255,107,0,0.25)] text-white shadow-[0_0_12px_rgba(255,107,0,0.15)] group-hover:shadow-[0_0_16px_rgba(255,107,0,0.3)] transition-all duration-300 shrink-0">
                <Linkedin className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-wider block">LINKEDIN</span>
                <span className="text-[#F8FAFC] text-xs sm:text-sm font-bold font-mono truncate block">linkedin.com/in/arihant-j-40530b...</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/6 group-hover:border-orange-primary/25 text-[#94A3B8] group-hover:text-white transition-all relative z-10 shrink-0">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        </div>

        {/* Footer info */}
        <div className="border-t border-white/[0.08] mt-24 pt-8 text-center text-xs text-[#94A3B8] font-mono flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Arihant Jain. All rights reserved.</p>
          <p className="hover:text-[#F8FAFC] transition-colors">
            Built with Next.js and Tailwind CSS by <span className="text-[#F8FAFC]">Arihant Jain</span>
          </p>
        </div>
      </div>
      
      {/* Footer horizontal guide line (design framework) */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/[0.14] pointer-events-none z-0" />

      {/* Footer bottom Intersection Nodes */}
      <div className="absolute bottom-0 left-[4%] w-[5px] h-[5px] -translate-x-1/2 translate-y-1/2 bg-white/[0.22] border border-white/[0.1] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-[18%] xl:left-[calc(50%-640px)] w-[5px] h-[5px] -translate-x-1/2 translate-y-1/2 bg-white/[0.22] border border-white/[0.1] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[5px] h-[5px] bg-white/[0.22] border border-white/[0.1] pointer-events-none z-0" />
      <div className="absolute bottom-0 right-[18%] xl:right-[calc(50%-640px)] w-[5px] h-[5px] translate-x-1/2 translate-y-1/2 bg-white/[0.22] border border-white/[0.1] pointer-events-none z-0" />
      <div className="absolute bottom-0 right-[4%] w-[5px] h-[5px] translate-x-1/2 translate-y-1/2 bg-white/[0.22] border border-white/[0.1] pointer-events-none z-0" />
    </section>
  );
}
