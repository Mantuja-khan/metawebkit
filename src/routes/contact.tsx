import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — MetaWebkit" },
      {
        name: "description",
        content:
          "Get in touch with MetaWebkit for custom website design, social media marketing, and digital growth proposals.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Both Web Design & Social Media",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full min-h-screen bg-[#FFF4F4] text-slate-800 font-sans selection:bg-[#619DC6] selection:text-white">
      <SiteHeader />

      {/* Hero Banner with Bottom Zigzag Curve */}
      <section className="w-full bg-gradient-to-r from-[#619DC6] via-[#A6C8E2] to-[#619DC6] text-white py-16 lg:py-24 text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-6 sm:pb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFF4F4] block mb-2 font-heading">
            LET'S COLLABORATE
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight mb-4 uppercase">
            Start Your Digital <br />
            <span className="text-slate-900">Transformation Today</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-slate-100 leading-relaxed">
            Ready to upgrade your website or accelerate your social media growth? Fill out the form below or reach
            out directly. We respond within 24 hours.
          </p>
        </div>

        {/* Bottom Zigzag Curve Divider */}
        <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
          <svg
            viewBox="0 0 1200 40"
            preserveAspectRatio="none"
            className="relative block w-full h-5 sm:h-8 md:h-10 text-[#FFF4F4] fill-current"
          >
            <path d="M0,0 L40,25 L80,0 L120,25 L160,0 L200,25 L240,0 L280,25 L320,0 L360,25 L400,0 L440,25 L480,0 L520,25 L560,0 L600,25 L640,0 L680,25 L720,0 L760,25 L800,0 L840,25 L880,0 L920,25 L960,0 L1000,25 L1040,0 L1080,25 L1120,0 L1160,25 L1200,0 L1200,40 L0,40 Z" />
          </svg>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="w-full py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Info Side */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#619DC6] block mb-1">
                  Contact Information
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900">
                  We'd Love To Hear From You
                </h2>
                <div className="w-14 h-1.5 bg-[#619DC6] rounded-full mt-2 mb-4" />
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Have questions about our process, pricing, or want a custom strategy audit? Connect with our
                  senior digital strategists today.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-start space-x-4 bg-white p-5 rounded-xl border border-[#A6C8E2]/60 shadow-xs">
                  <div className="w-10 h-10 rounded-lg bg-[#619DC6]/20 text-[#619DC6] flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase text-slate-900 font-heading">Our Studio</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      123 Creative Boulevard, Suite 400, New York, NY 10001
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 bg-white p-5 rounded-xl border border-[#A6C8E2]/60 shadow-xs">
                  <div className="w-10 h-10 rounded-lg bg-[#619DC6]/20 text-[#619DC6] flex items-center justify-center flex-shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase text-slate-900 font-heading">Call Directly</h4>
                    <p className="text-xs text-slate-600 mt-0.5">+1-234-567-8900 / +1-234-567-8901</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 bg-white p-5 rounded-xl border border-[#A6C8E2]/60 shadow-xs">
                  <div className="w-10 h-10 rounded-lg bg-[#619DC6]/20 text-[#619DC6] flex items-center justify-center flex-shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase text-slate-900 font-heading">Email Inquiries</h4>
                    <p className="text-xs text-slate-600 mt-0.5">contact@metawebkit.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 bg-white p-5 rounded-xl border border-[#A6C8E2]/60 shadow-xs">
                  <div className="w-10 h-10 rounded-lg bg-[#619DC6]/20 text-[#619DC6] flex items-center justify-center flex-shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase text-slate-900 font-heading">Operating Hours</h4>
                    <p className="text-xs text-slate-600 mt-0.5">Monday – Friday : 9:00 AM – 6:00 PM EST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="lg:col-span-7">
              <div className="bg-white p-8 sm:p-10 rounded-2xl border-2 border-[#A6C8E2]/80 shadow-xl">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-[#619DC6]/20 text-[#619DC6] rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 size={36} />
                    </div>
                    <h3 className="text-2xl font-bold font-heading text-slate-900 mb-2">
                      Thank You for Reaching Out!
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mb-6">
                      We have received your project details. One of our digital strategists will contact you
                      within 24 hours with an actionable roadmap and proposal.
                    </p>
                    <Button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="bg-[#619DC6] hover:bg-[#5287ab] text-white text-xs"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="text-xl font-bold font-heading text-slate-900 mb-1">
                      Request A Project Proposal
                    </h3>
                    <p className="text-xs text-slate-500 mb-6">
                      Tell us about your project goals and we will prepare a tailored scope.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. John Doe"
                          className="w-full text-xs bg-[#FFF4F4] border border-[#A6C8E2] rounded px-3.5 py-2.5 focus:outline-none focus:border-[#619DC6]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. john@company.com"
                          className="w-full text-xs bg-[#FFF4F4] border border-[#A6C8E2] rounded px-3.5 py-2.5 focus:outline-none focus:border-[#619DC6]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+1 (555) 000-0000"
                          className="w-full text-xs bg-[#FFF4F4] border border-[#A6C8E2] rounded px-3.5 py-2.5 focus:outline-none focus:border-[#619DC6]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          Service of Interest
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full text-xs bg-[#FFF4F4] border border-[#A6C8E2] rounded px-3.5 py-2.5 focus:outline-none focus:border-[#619DC6]"
                        >
                          <option>Both Web Design & Social Media</option>
                          <option>Custom Website Design Only</option>
                          <option>Social Media Management Only</option>
                          <option>Reels & Video Content Creation</option>
                          <option>Paid Ad Campaigns (Meta/LinkedIn)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        Tell Us About Your Project & Goals *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Briefly describe your current website, social media targets, and timeline..."
                        className="w-full text-xs bg-[#FFF4F4] border border-[#A6C8E2] rounded px-3.5 py-2.5 focus:outline-none focus:border-[#619DC6]"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-[#464B71] hover:bg-[#363a58] text-white py-3 font-semibold uppercase tracking-wider text-xs shadow-md transition-colors flex items-center justify-center gap-2 rounded-none"
                    >
                      <Send size={14} /> Submit Request
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
