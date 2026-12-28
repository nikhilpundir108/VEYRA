import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hook/useAuth";
// import { useNavigate } from "react-router";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  contact: "",
  password: "",
  isSeller: false,
};

const COLLECTIONS = [
  { name: "Men", detail: "Tailored & Essential" },
  { name: "Women", detail: "Architectural & Fluid" },
  { name: "Kids", detail: "Everyday Form" },
];

function MailIcon() {
  return (
    <svg
      className="w-[18px] h-[18px] shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      className="w-[18px] h-[18px] shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function EyeIcon({ open }) {
  if (open) {
    return (
      <svg
        className="w-[18px] h-[18px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    );
  }
  return (
    <svg
      className="w-[18px] h-[18px]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function AlertCircleIcon() {
  return (
    <svg
      className="w-[18px] h-[18px] mt-0.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg
      className="w-[18px] h-[18px] mt-0.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function validate(values) {
  const errors = {};

  if (values.fullName.trim().length < 3) {
    errors.fullName = "Enter at least 3 characters for your full name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  const digits = values.contact.replace(/\D/g, "");
  if (digits.length !== 10) {
    errors.contact = "Enter a 10-digit contact number.";
  }

  if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}

export default function Register({ onSubmit }) {
  const { handleRegister } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [banner, setBanner] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue = type === "checkbox" ? checked : value;

    setForm((prev) => ({ ...prev, [name]: nextValue }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (banner?.type === "error") {
      setBanner(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setBanner(null);

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setBanner({
        type: "error",
        message:
          "Please review the highlighted fields before creating your account.",
      });
      return;
    }

    setErrors({});
    const payload = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      contact: form.contact.replace(/\D/g, ""),
      password: form.password,
      isSeller: Boolean(form.isSeller),
    };

    try {
      setSubmitting(true);
      const data = onSubmit
        ? await onSubmit(payload)
        : await handleRegister(payload);
      setBanner({
        type: "success",
        message:
          data?.message ||
          `Account created successfully for ${payload.isSeller ? "seller" : "buyer"} registration.`,
      });
      setForm(INITIAL_FORM);
      navigate("/");
    } catch (err) {
      setBanner({
        type: "error",
        message: err?.message || "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // text-base on mobile prevents iOS Safari auto-zoom on focus; sm:text-sm restores crisp desktop scale
  const inputBase =
    "w-full min-h-[44px] rounded-lg bg-surface-lowest border text-base sm:text-sm text-ivory placeholder:text-stone focus:outline-none focus:ring-1 transition-colors duration-150 ease-out";
  const inputNormal =
    "border-outline-subtle focus:border-ivory focus:ring-ivory";
  const inputInvalid = "border-danger focus:border-danger focus:ring-danger";

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-surface text-ivory">
      {/* Compact Monochrome Header (Mobile & Tablet) */}
      <header className="lg:hidden w-full px-6 py-4 bg-surface-low border-b border-outline-subtle flex items-baseline justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory shrink-0"
        >
          <span className="font-display text-base font-medium tracking-[0.35em] text-ivory">
            V E Y R A
          </span>
        </Link>
        <span className="text-[11px] font-medium tracking-[0.16em] text-sand text-right">
          CONTEMPORARY FASHION
        </span>
      </header>

      {/* Left Editorial Brand Panel (Desktop) */}
      <aside className="hidden lg:flex lg:col-span-5 xl:col-span-5 bg-surface-low border-r border-outline-subtle p-10 xl:p-14 flex-col justify-between gap-12">
        {/* Monochrome Brand Lockup */}
        <header className="flex items-baseline justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
          >
            <span className="font-display text-lg font-medium tracking-[0.38em] text-ivory">
              V E Y R A
            </span>
          </Link>
          <span className="text-[11px] font-medium tracking-[0.2em] text-sand">
            CONTEMPORARY FASHION
          </span>
        </header>

        {/* Architectural Editorial Statement & Collections */}
        <div className="flex flex-col gap-10 my-auto py-8">
          <div className="flex flex-col gap-5">
            <div className="w-12 border-t border-stone" aria-hidden="true" />
            <p className="font-display text-[40px] xl:text-[46px] font-medium leading-[1.12] tracking-tight text-ivory">
              Wear Your Era.
            </p>
            <p className="text-base leading-relaxed text-sand max-w-[38ch]">
              Minimalist silhouettes crafted for men, women, and
              kids&mdash;united under one contemporary house.
            </p>
          </div>

          {/* Restrained Collections Index */}
          <div
            aria-label="VEYRA Collections"
            className="flex flex-col border-t border-outline-subtle"
          >
            {COLLECTIONS.map((item) => (
              <div
                key={item.name}
                className="flex items-baseline justify-between py-4 border-b border-outline-subtle"
              >
                <span className="font-display text-base font-medium text-ivory">
                  {item.name}
                </span>
                <span className="text-xs font-medium tracking-wide text-sand/80">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Subtle House Footer */}
        <div className="flex items-center justify-between gap-4 text-xs text-sand/75">
          <span>Direct &amp; Boutique Access</span>
          <span className="tracking-wider">Est. 2026</span>
        </div>
      </aside>

      {/* Right Registration Panel (Responsive Full-Width on Mobile, Open Editorial Space on Desktop) */}
      <main className="lg:col-span-7 flex flex-col justify-between lg:justify-center items-center px-6 py-8 sm:px-8 sm:py-12 lg:p-12 xl:p-16">
        <section
          aria-labelledby="register-heading"
          className="w-full max-w-md flex flex-col gap-6 sm:gap-7 my-auto"
        >
          {/* Heading */}
          <div className="flex flex-col gap-1.5">
            <span className="lg:hidden text-xs font-medium tracking-wide text-sand">
              Wear Your Era.
            </span>
            <h1
              id="register-heading"
              className="font-display text-[28px] sm:text-[32px] font-medium leading-tight tracking-tight text-ivory"
            >
              Create your account
            </h1>
            <p className="text-sm leading-relaxed text-sand">
              One VEYRA account for men&rsquo;s, women&rsquo;s, and kids&rsquo;
              collections.
            </p>
          </div>

          {/* Inline Form Feedback Banner */}
          {banner && (
            <div
              role={banner.type === "error" ? "alert" : "status"}
              className={
                banner.type === "error"
                  ? "flex items-start gap-2.5 px-4 py-3 rounded-lg bg-danger-bg border border-danger text-danger-ink text-xs leading-relaxed"
                  : "flex items-start gap-2.5 px-4 py-3 rounded-lg bg-surface-high border border-ivory text-ivory text-xs leading-relaxed"
              }
            >
              {banner.type === "error" ? (
                <AlertCircleIcon />
              ) : (
                <span className="text-ivory">
                  <CheckCircleIcon />
                </span>
              )}
              <span>{banner.message}</span>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
          >
            {/* Full Name */}
            <label className="flex flex-col gap-1.5 w-full">
              <span className="text-xs font-medium tracking-wide text-ivory">
                Full Name
              </span>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Amara Vance"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? "fullName-error" : "fullName-hint"
                }
                className={`${inputBase} px-4 py-2.5 ${
                  errors.fullName ? inputInvalid : inputNormal
                }`}
              />
              {errors.fullName ? (
                <span
                  id="fullName-error"
                  role="alert"
                  className="text-xs text-danger"
                >
                  {errors.fullName}
                </span>
              ) : (
                <span id="fullName-hint" className="text-xs text-sand/75">
                  Minimum 3 characters
                </span>
              )}
            </label>

            {/* Email */}
            <label className="flex flex-col gap-1.5 w-full">
              <span className="text-xs font-medium tracking-wide text-ivory">
                Email
              </span>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-sand pointer-events-none">
                  <MailIcon />
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="amara@veyra.studio"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`${inputBase} pl-10 pr-4 py-2.5 ${
                    errors.email ? inputInvalid : inputNormal
                  }`}
                />
              </div>
              {errors.email && (
                <span
                  id="email-error"
                  role="alert"
                  className="text-xs text-danger"
                >
                  {errors.email}
                </span>
              )}
            </label>

            {/* Contact Number */}
            <label className="flex flex-col gap-1.5 w-full">
              <span className="text-xs font-medium tracking-wide text-ivory">
                Contact Number
              </span>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-sand pointer-events-none">
                  <PhoneIcon />
                </span>
                <input
                  id="contact"
                  name="contact"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={14}
                  value={form.contact}
                  onChange={handleChange}
                  placeholder="415 555 0192"
                  aria-invalid={Boolean(errors.contact)}
                  aria-describedby={
                    errors.contact ? "contact-error" : "contact-hint"
                  }
                  className={`${inputBase} pl-10 pr-4 py-2.5 tabular-nums ${
                    errors.contact ? inputInvalid : inputNormal
                  }`}
                />
              </div>
              {errors.contact ? (
                <span
                  id="contact-error"
                  role="alert"
                  className="text-xs text-danger"
                >
                  {errors.contact}
                </span>
              ) : (
                <span id="contact-hint" className="text-xs text-sand/75">
                  10-digit phone number
                </span>
              )}
            </label>

            {/* Password */}
            <label className="flex flex-col gap-1.5 w-full">
              <span className="text-xs font-medium tracking-wide text-ivory">
                Password
              </span>
              <div className="relative flex items-center">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="At least 6 characters"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "password-error" : "password-hint"
                  }
                  className={`${inputBase} pl-4 pr-12 py-2.5 ${
                    errors.password ? inputInvalid : inputNormal
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute right-1.5 inline-flex items-center justify-center w-9 h-9 rounded text-sand hover:text-ivory hover:bg-surface-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory transition-colors duration-150 ease-out cursor-pointer"
                >
                  <EyeIcon open={showPassword} />
                </button>
              </div>
              {errors.password ? (
                <span
                  id="password-error"
                  role="alert"
                  className="text-xs text-danger"
                >
                  {errors.password}
                </span>
              ) : (
                <span id="password-hint" className="text-xs text-sand/75">
                  Minimum 6 characters
                </span>
              )}
            </label>

            {/* isSeller Checkbox */}
            <div className="pt-1">
              <label className="flex items-start gap-3 p-4 rounded-lg bg-surface-card border border-outline-subtle hover:border-stone cursor-pointer select-none transition-colors duration-150 ease-out">
                <input
                  id="isSeller"
                  name="isSeller"
                  type="checkbox"
                  checked={form.isSeller}
                  onChange={handleChange}
                  className="mt-0.5 w-4 h-4 rounded accent-[#f5f1e9] bg-surface-lowest border border-stone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory cursor-pointer shrink-0"
                />
                <div className="flex flex-col gap-0.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="text-sm font-semibold text-ivory">
                      Register as a seller
                    </span>
                    <code className="font-mono text-xs font-medium text-ivory">
                      isSeller
                    </code>
                  </div>
                  <span className="text-xs leading-relaxed text-sand">
                    Enable boutique and collection listings on your account.
                  </span>
                </div>
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-ivory hover:bg-sand disabled:opacity-60 text-obsidian text-sm font-semibold tracking-wide transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:opacity-90 cursor-pointer disabled:cursor-not-allowed"
              >
                {submitting ? "Creating Account..." : "Create Account"}
              </button>
            </div>
          </form>

          {/* Subtle Sign-In Link */}
          <div className="pt-5 border-t border-outline-subtle text-center">
            <p className="text-sm text-sand">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-ivory hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory rounded"
              >
                Sign in
              </Link>
            </p>
          </div>
        </section>

        {/* Minimal Footer */}
        <footer className="w-full max-w-md mt-8 lg:mt-10 text-center">
          <p className="text-xs text-sand/75 tracking-wide">
            V E Y R A &middot; CONTEMPORARY FASHION &middot; Wear Your Era.
          </p>
        </footer>
      </main>
    </div>
  );
}
