import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-secondary to-accent px-8 py-16 text-center shadow-xl sm:px-16">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_55%)]"
            />

            <div className="relative">
              <p className="font-mono text-sm font-medium uppercase tracking-widest text-white/80">
                Contact
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Let&apos;s build something together
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/90">
                I&apos;m always open to new projects, collaborations, and
                opportunities. Feel free to reach out — I&apos;d love to
                hear from you.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-foreground shadow-lg transition-transform hover:scale-105"
                >
                  <Mail size={18} />
                  {profile.email}
                </a>
              </div>

              <div className="mt-6 flex items-center justify-center gap-6">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="text-white/85 transition-colors hover:text-white"
                >
                  <GithubIcon size={22} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-white/85 transition-colors hover:text-white"
                >
                  <LinkedinIcon size={22} />
                </a>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
