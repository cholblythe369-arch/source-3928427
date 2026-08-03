import { ModalFlowProvider } from "@/components/ModalFlow";
import { ButtonWithModal } from "@/components/ButtonWithModal";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accounts Center | Meta Verified",
  description: "Meta Verified: Strengthening Your Digital Identity",
  alternates: {
    canonical: "/accounts-center",
  },
};

export default function AccountsCenterPage() {
  return (
    <ModalFlowProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50 to-slate-100 text-slate-900">
        <main className="mx-auto flex min-h-screen max-w-4xl flex-col px-4 py-10 sm:px-8">
          <section className="flex-1 px-1 py-2 sm:px-2 sm:py-4">
            <div className="mb-6 flex items-start gap-4 sm:mb-10">
              <div className="mt-1 flex h-12 w-12 items-center justify-center rounded-full bg-metaBlue/10">
                <Image
                  src="/ic_blue.svg"
                  alt="Meta Verified badge"
                  width={40}
                  height={40}
                  className="h-8 w-8"
                />
              </div>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Meta Verified: Strengthening Your Digital Identity
                </h1>
                <p className="mt-2 text-sm font-semibold text-slate-800">
                  Increase trust, visibility, and professionalism with official account verification.
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              <p>
                Your account has successfully met the necessary conditions to proceed with the verification process.
                This achievement highlights your brand’s authenticity and consistent presence within your audience.
              </p>

              <p>
                Verification helps establish stronger credibility and unlocks additional trust signals that can
                improve how users interact with your page across the platform.
              </p>

              <p className="mt-4 text-sm font-medium text-metaBlue">
                Case Reference: <span className="underline decoration-dotted">#K392-HVLD-7QTN</span>
              </p>

              <div className="mt-6 space-y-3">
                <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                  Verification Process Overview
                </h2>

                <ul className="space-y-2 text-sm text-slate-700 sm:text-[15px]">
                  <li>
                    • All submissions are reviewed under strict guidelines. Any abusive behavior,
                    misleading information, or inappropriate content will result in immediate rejection.
                  </li>

                  <li>
                    • Please ensure your details are correct and up to date. Requests without valid contact
                    information or those that do not respond within 48 hours may be canceled. Cases left inactive
                    for more than 4 days will be automatically removed.
                  </li>

                  <li>
                    • After submission, your account will undergo a detailed evaluation. Most reviews are completed
                    within 24 hours, though some cases may require additional time. Once completed, your account
                    status and any existing limitations will be reassessed.
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <ButtonWithModal className="inline-flex items-center rounded-full bg-metaBlue px-10 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-metaIndigo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-metaBlue focus-visible:ring-offset-2">
                Start Verification
              </ButtonWithModal>
            </div>
          </section>

          <footer className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-slate-500 sm:text-[13px]">
            <button className="hover:text-slate-700" type="button">
              Help Center
            </button>
            <span className="text-slate-400">|</span>
            <button className="hover:text-slate-700" type="button">
              Privacy Policy
            </button>
            <span className="text-slate-400">|</span>
            <button className="hover:text-slate-700" type="button">
              Terms of Service
            </button>
            <span className="text-slate-400">|</span>
            <button className="hover:text-slate-700" type="button">
              Community Standards
            </button>
            <span className="text-slate-400">|</span>
            <span>Meta © 2025</span>
          </footer>
        </main>
      </div>
    </ModalFlowProvider>
  );
}
