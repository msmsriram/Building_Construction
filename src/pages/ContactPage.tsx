import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Check, Copy, Download, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { COMPANY } from '../data/brochureData';
import { useLocation } from 'react-router-dom';

const SECTORS = [
  'Industrial Building & Sheds',
  'Heavy Machine / Pile Foundation',
  'ETP & STP Plant',
  'Project Management (PMC)',
  'Residential / Bungalow / Farmhouse',
  'Roads & Infrastructure',
];

export function ContactPage() {
  const [copied, setCopied] = useState<string | null>(null);
  const { state } = useLocation();
  const project = state?.project;
  const initialSector = project?.category === 'Foundations & Piling' ? SECTORS[1]
    : project?.category === 'Residential & Villas' ? SECTORS[4]
    : project?.category === 'Roads & Waterproofing' ? SECTORS[5]
    : state?.category === 'management' ? SECTORS[3]
    : state?.category === 'residential' ? SECTORS[4]
    : state?.category === 'infrastructure' ? SECTORS[5] : SECTORS[0];
  const [sector, setSector] = useState(initialSector);
  const [clientName, setClientName] = useState('');
  const [location, setLocation] = useState('Pune / PCMC');
  const [notes, setNotes] = useState<string>(project
    ? `I would like to discuss work similar to your gallery photo #${project.id} (${project.title}).`
    : state?.service ? 'I would like to discuss ' + state.service + '.' : '');

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };

  const composedSubject = encodeURIComponent(`Project Inquiry: ${sector} â€” ${clientName || 'Client'}`);
  const composedBody = encodeURIComponent(
    `Hello Disha EnCon Team,\n\nName / Organization: ${clientName || 'N/A'}\nSector: ${sector}\nSite Location: ${location}\nProject Brief:\n${notes || 'Please share consultation availability.'}\n`,
  );
  const whatsappUrl = `https://wa.me/919867026219?text=${composedBody}`;
  const mailtoUrl = `mailto:info@dishaencon.com?subject=${composedSubject}&body=${composedBody}`;

  return (
    <div className="min-h-screen bg-[#0c1115] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Office directions, direct details and QR */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="font-mono-tech text-xs tracking-widest text-amber-400 uppercase">
                Contact Information Â· Pimpri, Pune
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Let&apos;s Engineer Your{' '}
                <span className="text-amber-400">Next Landmark.</span>
              </h1>
            </div>

            <div className="rounded-3xl border border-amber-400/25 bg-gradient-to-br from-amber-500/10 to-slate-900 p-6">
              <p className="font-mono-tech text-xs tracking-widest text-amber-400 uppercase">Area landmark</p>
              <h2 className="mt-2 font-display text-2xl font-bold">YCM Hospital</h2>
              <p className="mt-1 text-sm text-slate-300">Sant Tukaram Nagar, Pimpri</p>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(COMPANY.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-slate-950"
              >
                <MapPin size={17} /> Get directions to our office
              </a>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#12191f] p-6 space-y-5">
              <div>
                <p className="font-mono-tech text-[10px] tracking-widest text-amber-400 uppercase">
                  Direct Phone
                </p>
                <div className="mt-2 space-y-2">
                  {COMPANY.phones.map((ph) => (
                    <div key={ph} className="flex items-center justify-between gap-2">
                      <a
                        href={`tel:${ph.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-amber-300"
                      >
                        <Phone className="h-4 w-4 text-amber-400" />
                        {ph}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(ph)}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 font-mono-tech text-[10px] text-slate-300 hover:border-amber-400"
                      >
                        {copied === ph ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                        {copied === ph ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="font-mono-tech text-[10px] tracking-widest text-amber-400 uppercase">
                  Email Desks
                </p>
                <div className="mt-2 space-y-2">
                  {COMPANY.emails.map((em) => (
                    <div key={em} className="flex items-center justify-between gap-2">
                      <a
                        href={`mailto:${em}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 hover:text-amber-300"
                      >
                        <Mail className="h-4 w-4 text-amber-400" />
                        {em}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(em)}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 font-mono-tech text-[10px] text-slate-300 hover:border-amber-400"
                      >
                        {copied === em ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                        {copied === em ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="font-mono-tech text-[10px] tracking-widest text-amber-400 uppercase">
                  Head Office
                </p>
                <p className="mt-2 flex items-start gap-2 text-sm text-slate-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  {COMPANY.address}
                </p>
              </div>
            </div>

            {/* Brochure + QR Card */}
            <div className="flex items-center justify-between gap-4 rounded-3xl border border-amber-400/30 bg-gradient-to-r from-amber-500 to-orange-500 p-5 text-slate-950">
              <div>
                <p className="font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                  Company Profile
                </p>
                <p className="mt-1 font-display text-lg font-bold">Disha EnCon Brochure</p>
                <a
                  href={COMPANY.brochureUrl}
                  download
                  className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
                >
                  <Download className="h-3.5 w-3.5 text-amber-400" />
                  Download PDF
                </a>
              </div>
              <div className="rounded-2xl bg-white p-2.5 shadow-lg">
                <QRCodeSVG value={COMPANY.website} size={82} />
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Zero-Backend Inquiry Builder */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#12191f] p-7 sm:p-10">
              <p className="font-mono-tech text-xs tracking-widest text-amber-400 uppercase">
                Instant Project Brief Composer
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white">
                Configure &amp; Send Your Requirement
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Select your project division below to generate a structured engineering brief via
                Email or WhatsAppâ€”zero waiting, direct to Disha EnCon&apos;s team.
              </p>

              <div className="mt-8 space-y-6">
                <div>
                  <label className="font-mono-tech text-xs text-slate-300 uppercase">
                    1. Select Division / Scope
                  </label>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {SECTORS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setSector(item)}
                        className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition ${
                          sector === item
                            ? 'border-amber-400 bg-amber-400/15 text-amber-200'
                            : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-mono-tech text-xs text-slate-300 uppercase">
                      2. Your Name / Company
                    </label>
                    <input
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g., Rajesh Kulkarni / Apex Industries"
                      className="mt-2 w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono-tech text-xs text-slate-300 uppercase">
                      3. Site Location
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Chakan MIDC / Pimpri, Pune"
                      className="mt-2 w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono-tech text-xs text-slate-300 uppercase">
                    4. Approximate Area, Timeline or Notes
                  </label>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Describe built-up area, foundation requirement, or PMC timeline..."
                    className="mt-2 w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={mailtoUrl}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-amber-500 px-6 py-4 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400"
                  >
                    <Send className="h-4 w-4" />
                    Send via Email
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 px-6 py-4 text-sm font-bold text-emerald-200 transition hover:bg-emerald-500/25"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Send via WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
