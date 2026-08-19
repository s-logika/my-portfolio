import { GraduationCap, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <RevealOnScroll>
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-primary">
            About Me
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Get to know me
          </h2>
        </RevealOnScroll>

        <div className="mt-12 grid gap-10 md:grid-cols-[auto_1fr] md:items-center">
          <RevealOnScroll delay={0.1}>
            <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-3xl bg-gradient-to-br from-primary via-secondary to-accent font-display text-5xl font-bold text-white shadow-xl shadow-primary/20 md:mx-0">
              {profile.initials}
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <p className="text-lg leading-relaxed text-foreground/90">
              {profile.bio}
            </p>

            <ul className="mt-6 flex flex-col gap-3 text-sm text-muted">
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-primary" />
                {profile.location}
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-primary" />
                <a
                  href={`mailto:${profile.email}`}
                  className="transition-colors hover:text-foreground"
                >
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <GraduationCap size={16} className="text-primary" />
                Currently studying Full Stack Web Development at Uki
                Technology School
              </li>
            </ul>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
