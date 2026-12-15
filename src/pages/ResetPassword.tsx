
import { useState, type FormEvent, type ChangeEvent } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  Fingerprint,
  CheckCircle2,
  Globe2,
} from "lucide-react";

import { useResetPassword } from "../network/auth/queries";

export default function ResetPassword() {
  const { token } = useParams<{ token: string }>();

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const {
    mutate,
    isPending,
    error,
    reset,
  } = useResetPassword();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFormError("");
    reset();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setFormError("");
    reset();

    if (!token) {
      setFormError("Invalid password reset link.");
      return;
    }

    if (formData.password.length < 8) {
      setFormError("Password must be at least 8 characters long.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    mutate(
      {
        token,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          setFormData({
            password: "",
            confirmPassword: "",
          });
        },
      }
    );
  };

  const backendError =
    error?.response?.data?.message ||
    (error ? "Unable to reset your password. Please try again." : "");

  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">

      {/* LEFT DESIGN PANEL */}

      <section className="relative hidden lg:flex min-h-screen flex-col justify-between overflow-hidden bg-[#15181e] px-12 xl:px-20 py-12 text-white">

        {/* Background effects */}

        <div className="absolute -right-40 top-20 h-[450px] w-[450px] rounded-full border border-[#d91222]/20 shadow-[0_0_120px_rgba(217,18,34,0.08)]" />

        <div className="absolute -left-40 bottom-[-180px] h-[400px] w-[400px] rounded-full border border-[#d91222]/20" />

        <div className="absolute right-0 top-0 h-full w-full bg-[radial-gradient(ellipse_at_75%_45%,rgba(217,18,34,0.10),transparent_55%)] pointer-events-none" />

        {/* Logo */}

        <Link to="/" className="relative z-10 flex w-fit items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d91222] text-2xl font-black">
            A
          </div>

          <span className="text-xl font-extrabold tracking-[0.18em]">
            AVENDCREST
          </span>

        </Link>

        {/* Main content */}

        <div className="relative z-10 my-auto max-w-xl py-16">

          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#d91222]/30 bg-[#d91222]/10 px-4 py-2">

            <span className="h-2 w-2 rounded-full bg-[#d91222] shadow-[0_0_12px_#d91222]" />

            <span className="text-[10px] font-bold tracking-[0.22em] text-[#f15b65]">
              ACCOUNT SECURITY
            </span>

          </div>

          <h1 className="text-5xl xl:text-7xl font-extrabold leading-[1.12] tracking-tight">

            Protect your
            <br />

            <span className="text-[#d91222]">
              account.
            </span>

          </h1>

          <p className="mt-8 max-w-md text-sm leading-8 text-gray-400 xl:text-base">
            Create a strong new password to secure your
            AvendCrest account and continue your digital
            investment journey with confidence.
          </p>

          {/* Feature cards */}

          <div className="mt-14 space-y-7">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#d91222]">
                <ShieldCheck size={22} />
              </div>

              <div>
                <h3 className="text-sm font-semibold">
                  Secure password recovery
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Protecting your account access.
                </p>
              </div>

            </div>

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#d91222]">
                <Globe2 size={22} />
              </div>

              <div>
                <h3 className="text-sm font-semibold">
                  Your investments, protected
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Your account security matters.
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Footer */}

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6 text-[9px] tracking-[0.18em] text-gray-500">

          <span>
            AVENDCREST © {new Date().getFullYear()}
          </span>

          <span>
            INVEST WITH CLARITY.
          </span>

        </div>

      </section>

      {/* RIGHT FORM SECTION */}

      <section className="flex min-h-screen items-center justify-center bg-white px-5 py-8 sm:px-10 lg:px-12 xl:px-20">

        <div className="w-full max-w-[450px]">

          {/* Mobile logo */}

          <div className="mb-16 flex lg:hidden">

            <Link to="/" className="flex items-center gap-3 text-[#15181e]">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d91222] text-xl font-black text-white">
                A
              </div>

              <span className="text-lg font-extrabold tracking-[0.15em]">
                AVENDCREST
              </span>

            </Link>

          </div>

          {submitted ? (

            /* SUCCESS STATE */

            <div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50">
                <CheckCircle2 size={30} className="text-green-600" />
              </div>

              <span className="mt-8 block text-[10px] font-bold tracking-[0.25em] text-green-600">
                PASSWORD UPDATED
              </span>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#15181e] sm:text-4xl">
                All set!
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-500">
                Your AvendCrest password has been successfully
                updated. Your previous sessions have been
                invalidated for security.
              </p>

              <Link
                to="/login"
                className="group mt-8 flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-[#d91222] text-sm font-bold text-white shadow-lg shadow-[#d91222]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#b80f1d]"
              >
                Continue to sign in

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

            </div>

          ) : (

            <>

              {/* Form heading */}

              <div className="mb-10">

                <span className="text-[10px] font-bold tracking-[0.25em] text-[#d91222]">
                  PASSWORD RECOVERY
                </span>

                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#15181e] sm:text-4xl">
                  Create new password
                </h2>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  Choose a strong password for your AvendCrest
                  account. Make sure you can remember it.
                </p>

              </div>

              {/* Reset password form */}

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* NEW PASSWORD */}

                <div>

                  <label
                    htmlFor="password"
                    className="mb-2 block text-xs font-semibold text-[#15181e]"
                  >
                    New password
                  </label>

                  <div className="flex h-13 items-center gap-3 rounded-xl border border-gray-200 px-4 transition focus-within:border-[#d91222] focus-within:ring-4 focus-within:ring-[#d91222]/5">

                    <LockKeyhole size={18} className="shrink-0 text-gray-400" />

                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your new password"
                      value={formData.password}
                      onChange={handleChange}
                      autoComplete="new-password"
                      required
                      minLength={8}
                      disabled={isPending}
                      className="h-full w-full bg-transparent text-sm text-[#15181e] outline-none placeholder:text-gray-400"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="shrink-0 text-gray-400 transition hover:text-[#d91222]"
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>

                  </div>

                  <p className="mt-2 text-[11px] text-gray-400">
                    Use at least 8 characters.
                  </p>

                </div>

                {/* CONFIRM PASSWORD */}

                <div>

                  <label
                    htmlFor="confirmPassword"
                    className="mb-2 block text-xs font-semibold text-[#15181e]"
                  >
                    Confirm new password
                  </label>

                  <div className="flex h-13 items-center gap-3 rounded-xl border border-gray-200 px-4 transition focus-within:border-[#d91222] focus-within:ring-4 focus-within:ring-[#d91222]/5">

                    <LockKeyhole size={18} className="shrink-0 text-gray-400" />

                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your new password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      autoComplete="new-password"
                      required
                      minLength={8}
                      disabled={isPending}
                      className="h-full w-full bg-transparent text-sm text-[#15181e] outline-none placeholder:text-gray-400"
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                      className="shrink-0 text-gray-400 transition hover:text-[#d91222]"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>

                  </div>

                </div>

                {/* FRONTEND ERROR */}

                {formError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
                  >
                    {formError}
                  </div>
                )}

                {/* BACKEND ERROR */}

                {backendError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
                  >
                    {backendError}
                  </div>
                )}

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  disabled={isPending || !token}
                  className="group flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-[#d91222] text-sm font-bold text-white shadow-lg shadow-[#d91222]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#b80f1d] hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >

                  {isPending ? "Updating password..." : "Reset password"}

                  {!isPending && (
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  )}

                </button>

              </form>

            </>

          )}

          {/* Back to login */}

          <div className="mt-9 text-center text-xs text-gray-500">

            <Link
              to="/login"
              className="inline-flex items-center gap-2 font-bold text-[#d91222] hover:underline"
            >
              <ArrowLeft size={14} />
              Back to sign in
            </Link>

          </div>

          {/* Security information */}

          <div className="mt-10 rounded-xl border border-gray-100 bg-gray-50 p-4">

            <div className="flex items-start gap-3">

              <Fingerprint
                size={21}
                className="shrink-0 text-[#d91222]"
              />

              <div>

                <h3 className="text-xs font-bold text-[#15181e]">
                  Keep your account secure
                </h3>

                <p className="mt-1 text-[11px] leading-5 text-gray-500">
                  Never share your password or reset link
                  with anyone. AvendCrest will never ask you
                  to disclose your password.
                </p>

              </div>

            </div>

          </div>

          {/* Footer */}

          <div className="mt-12 flex items-center justify-center gap-2 text-[10px] text-gray-400">

            <ShieldCheck size={15} />

            <span>
              Your account security matters to us.
            </span>

          </div>

        </div>

      </section>

    </main>
  );
}
