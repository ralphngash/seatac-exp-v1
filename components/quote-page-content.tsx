"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";

interface FormData {
  fullName: string;
  companyName: string;
  phoneNumber: string;
  emailAddress: string;
  pickupLocation: string;
  deliveryLocation: string;
  serviceType: string;
  freightDescription: string;
  estimatedWeight: string;
  dimensions: string;
  additionalNotes: string;
}

interface FormErrors {
  fullName?: string;
  phoneNumber?: string;
  emailAddress?: string;
  pickupLocation?: string;
  deliveryLocation?: string;
  freightDescription?: string;
}

const serviceOptions = [
  "Air & Ocean Pickup",
  "LTL",
  "FTL",
  "Cross Docking",
  "Same-Day",
  "Dedicated Haul",
  "Oversize Load",
  "Secure Storage",
  "Not Sure",
];

export default function QuotePageContent() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    companyName: "",
    phoneNumber: "",
    emailAddress: "",
    pickupLocation: "",
    deliveryLocation: "",
    serviceType: "",
    freightDescription: "",
    estimatedWeight: "",
    dimensions: "",
    additionalNotes: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  // Simulated submit

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    }

    if (!formData.emailAddress.trim()) {
      newErrors.emailAddress = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailAddress)) {
      newErrors.emailAddress = "Please enter a valid email address";
    }

    if (!formData.pickupLocation.trim()) {
      newErrors.pickupLocation = "Pickup location is required";
    }

    if (!formData.deliveryLocation.trim()) {
      newErrors.deliveryLocation = "Delivery location is required";
    }

    if (!formData.freightDescription.trim()) {
      newErrors.freightDescription = "Freight description is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      
      await new Promise(r => setTimeout(r, 500)); // simulate
      console.log("Quote submitted (simulated)");
      setIsSubmitted(true);
    } catch (err) {
      console.error("Quote submission error:", err);
      setSubmitError("Something went wrong. Please try again or call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Page Hero */}
        <section className="bg-primary py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-accent font-display font-bold text-sm tracking-widest">
                GET STARTED
              </span>
              <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white tracking-wide mt-3">
                REQUEST A FREIGHT QUOTE
              </h1>
              <p className="font-sans text-white/70 text-base md:text-lg mt-4">
                Fill out the form and we&apos;ll get back to you fast — usually same business day.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content - Form & Sidebar */}
        <section className="bg-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Left Column - Form */}
              <div className="lg:col-span-2">
                {isSubmitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-sm p-8 text-center">
                    <div className="text-green-600 text-4xl mb-4">✅</div>
                    <h2 className="font-display font-bold text-2xl text-green-800 tracking-wide mb-2">
                      Quote Request Received!
                    </h2>
                    <p className="font-sans text-green-700 mt-4">
                      Thank you {formData.fullName}. We&apos;ve received your request and will follow up at{" "}
                      {formData.emailAddress} or {formData.phoneNumber} — usually within the same business day.
                    </p>
                    <p className="font-sans text-green-600 mt-4">
                      In the meantime, feel free to call us directly at{" "}
                      <a href="tel:+12062465420" className="font-semibold underline">
                        (206) 246-5420
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Contact Information */}
                    <div className="space-y-4">
                      <h2 className="font-display font-bold text-xl text-primary tracking-wide border-b border-border pb-2">
                        Contact Information
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-sans text-sm font-medium text-foreground mb-1.5">
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="border border-border rounded-sm px-4 py-3 font-sans text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent"
                            placeholder="John Smith"
                          />
                          {errors.fullName && (
                            <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                          )}
                        </div>
                        <div>
                          <label className="block font-sans text-sm font-medium text-foreground mb-1.5">
                            Company Name
                          </label>
                          <input
                            type="text"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            className="border border-border rounded-sm px-4 py-3 font-sans text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent"
                            placeholder="Your Company (optional)"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-sans text-sm font-medium text-foreground mb-1.5">
                            Phone Number <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            className="border border-border rounded-sm px-4 py-3 font-sans text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent"
                            placeholder="(206) 555-1234"
                          />
                          {errors.phoneNumber && (
                            <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>
                          )}
                        </div>
                        <div>
                          <label className="block font-sans text-sm font-medium text-foreground mb-1.5">
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            name="emailAddress"
                            value={formData.emailAddress}
                            onChange={handleChange}
                            className="border border-border rounded-sm px-4 py-3 font-sans text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent"
                            placeholder="you@company.com"
                          />
                          {errors.emailAddress && (
                            <p className="text-red-500 text-xs mt-1">{errors.emailAddress}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Shipment Details */}
                    <div className="space-y-4 pt-4">
                      <h2 className="font-display font-bold text-xl text-primary tracking-wide border-b border-border pb-2">
                        Shipment Details
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-sans text-sm font-medium text-foreground mb-1.5">
                            Pickup Location <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="pickupLocation"
                            value={formData.pickupLocation}
                            onChange={handleChange}
                            className="border border-border rounded-sm px-4 py-3 font-sans text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent"
                            placeholder="City, address, or airport"
                          />
                          {errors.pickupLocation && (
                            <p className="text-red-500 text-xs mt-1">{errors.pickupLocation}</p>
                          )}
                        </div>
                        <div>
                          <label className="block font-sans text-sm font-medium text-foreground mb-1.5">
                            Delivery Location <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="deliveryLocation"
                            value={formData.deliveryLocation}
                            onChange={handleChange}
                            className="border border-border rounded-sm px-4 py-3 font-sans text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent"
                            placeholder="City or address"
                          />
                          {errors.deliveryLocation && (
                            <p className="text-red-500 text-xs mt-1">{errors.deliveryLocation}</p>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="block font-sans text-sm font-medium text-foreground mb-1.5">
                          Service Type
                        </label>
                        <select
                          name="serviceType"
                          value={formData.serviceType}
                          onChange={handleChange}
                          className="border border-border rounded-sm px-4 py-3 font-sans text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                        >
                          <option value="">Select a service type</option>
                          {serviceOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block font-sans text-sm font-medium text-foreground mb-1.5">
                          Freight Description <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          name="freightDescription"
                          value={formData.freightDescription}
                          onChange={handleChange}
                          rows={3}
                          className="border border-border rounded-sm px-4 py-3 font-sans text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                          placeholder="What are you shipping?"
                        />
                        {errors.freightDescription && (
                          <p className="text-red-500 text-xs mt-1">{errors.freightDescription}</p>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-sans text-sm font-medium text-foreground mb-1.5">
                            Estimated Weight
                          </label>
                          <input
                            type="text"
                            name="estimatedWeight"
                            value={formData.estimatedWeight}
                            onChange={handleChange}
                            className="border border-border rounded-sm px-4 py-3 font-sans text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent"
                            placeholder="lbs or kg"
                          />
                        </div>
                        <div>
                          <label className="block font-sans text-sm font-medium text-foreground mb-1.5">
                            Dimensions
                          </label>
                          <input
                            type="text"
                            name="dimensions"
                            value={formData.dimensions}
                            onChange={handleChange}
                            className="border border-border rounded-sm px-4 py-3 font-sans text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent"
                            placeholder="L × W × H inches or feet"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block font-sans text-sm font-medium text-foreground mb-1.5">
                          Additional Notes
                        </label>
                        <textarea
                          name="additionalNotes"
                          value={formData.additionalNotes}
                          onChange={handleChange}
                          rows={2}
                          className="border border-border rounded-sm px-4 py-3 font-sans text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                          placeholder="Any special requirements or details..."
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                      {submitError && (
                        <p className="text-red-500 text-sm mb-3">{submitError}</p>
                      )}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-accent hover:bg-accent/90 disabled:opacity-60 disabled:cursor-not-allowed text-white font-display font-bold text-sm tracking-wider px-6 py-4 transition-colors"
                      >
                        {isSubmitting ? "SUBMITTING..." : "SUBMIT QUOTE REQUEST"}
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Right Column - Contact Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-muted rounded-sm p-6 lg:sticky lg:top-24">
                  <h3 className="font-display font-bold text-xl text-primary tracking-wide mb-4">
                    Prefer to Call?
                  </h3>
                  <a
                    href="tel:+12062465420"
                    className="block text-accent font-display font-bold text-2xl tracking-wide hover:text-accent/80 transition-colors mb-4"
                  >
                    (206) 246-5420
                  </a>
                  <p className="font-sans text-sm text-muted-foreground mb-6">
                    Our office is open Monday–Friday, 7am–6pm. If you have an urgent shipment, calling is the fastest way to get help.
                  </p>

                  <div className="border-t border-border pt-6 space-y-4">
                    <div>
                      <span className="font-sans text-xs text-muted-foreground uppercase tracking-wider">
                        Email
                      </span>
                      <a
                        href="mailto:seatacexpress@seatacexpress.com"
                        className="block font-sans text-sm text-foreground hover:text-accent transition-colors mt-1"
                      >
                        seatacexpress@seatacexpress.com
                      </a>
                    </div>
                    <div>
                      <span className="font-sans text-xs text-muted-foreground uppercase tracking-wider">
                        Address
                      </span>
                      <p className="font-sans text-sm text-foreground mt-1">
                        14221 20th Ave S<br />
                        Seattle, WA 98168
                      </p>
                    </div>
                    <div>
                      <span className="font-sans text-xs text-muted-foreground uppercase tracking-wider">
                        Hours
                      </span>
                      <table className="w-full mt-2">
                        <tbody className="font-sans text-sm text-foreground">
                          <tr>
                            <td className="py-0.5 pr-4">Office:</td>
                            <td className="py-0.5">Mon–Fri, 7am – 6pm</td>
                          </tr>
                          <tr>
                            <td className="py-0.5 pr-4">Dock:</td>
                            <td className="py-0.5">Mon–Fri, 9am – 3pm</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4 mt-6">
                    <p className="font-sans text-xs text-muted-foreground italic">
                      We respond to quote requests same business day.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What Happens Next - Process Steps */}
        <section className="bg-muted py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-accent font-display font-bold text-sm tracking-widest">
                THE PROCESS
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-primary tracking-wide mt-3">
                SIMPLE & FAST
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="bg-white rounded-sm p-6 relative">
                <div className="absolute -top-4 left-6 w-8 h-8 bg-accent text-white font-display font-bold text-lg flex items-center justify-center rounded-sm">
                  1
                </div>
                <h3 className="font-display font-bold text-lg text-primary tracking-wide mt-4 mb-2">
                  Submit Your Request
                </h3>
                <p className="font-sans text-sm text-muted-foreground">
                  Fill out the form with your freight details. The more info you give, the faster we can quote.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-white rounded-sm p-6 relative">
                <div className="absolute -top-4 left-6 w-8 h-8 bg-accent text-white font-display font-bold text-lg flex items-center justify-center rounded-sm">
                  2
                </div>
                <h3 className="font-display font-bold text-lg text-primary tracking-wide mt-4 mb-2">
                  We Review & Quote
                </h3>
                <p className="font-sans text-sm text-muted-foreground">
                  Our team reviews your request and puts together a competitive rate — usually same business day.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-white rounded-sm p-6 relative">
                <div className="absolute -top-4 left-6 w-8 h-8 bg-accent text-white font-display font-bold text-lg flex items-center justify-center rounded-sm">
                  3
                </div>
                <h3 className="font-display font-bold text-lg text-primary tracking-wide mt-4 mb-2">
                  We Move Your Freight
                </h3>
                <p className="font-sans text-sm text-muted-foreground">
                  Once you approve the quote, we schedule pickup and handle everything from there.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

