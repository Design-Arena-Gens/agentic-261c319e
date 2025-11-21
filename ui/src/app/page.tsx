const promptText = `Ultra-realistic 8K cinematic video of Lord Shiva in his fierce Mahakal form performing the divine Tandav amidst a cosmic battlefield of fire, storm, and cascading energy waves. His eyes blaze with transcendent intensity, matted locks swirling as the Ganga flows radiant from his crown. The Trishul gleams in his grasp while the damru unleashes thunderous beats that ripple through the universe. Mount Kailash trembles, rivers surge backward, and celestial beings witness in reverent awe as the dance annihilates negativity and restores cosmic balance. Frame the background with roaring flames, jagged lightning, and deep reverberant chants of “Har Har Mahadev” and “Om Namah Shivaya,” capturing the majestic, fierce, and spiritually electrifying essence of Mahakal’s Tandav — the dance of destruction and rebirth.`;

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-slate-100">
      <div className="aurora" />
      <div className="starfield" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="cosmic-gradient relative flex flex-col gap-10 px-6 pb-24 pt-24 sm:px-12 lg:px-24">
          <div className="absolute inset-0 z-0 opacity-70">
            <div className="starfield" />
          </div>
          <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-12">
            <div className="flex flex-col gap-4">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-orange-200 backdrop-blur">
                Mahakal Tandav Directive
              </div>
              <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Forge an ultra-realistic 8K cosmic dance of{" "}
                <span className="text-orange-400">Mahakal</span>
              </h1>
              <p className="max-w-3xl text-lg text-slate-200/80 sm:text-xl">
                Channel the primordial fury and grace of Lord Shiva&apos;s Tandav
                as he shatters darkness, ignites celestial fire, and restores
                balance to the trembling universe.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <FeatureCard
                title="Visual Fidelity"
                accent="text-orange-300"
                details={[
                  "8K HDR10+ framing",
                  "Volumetric energy waves",
                  "Cinematic macro close-ups",
                ]}
              />
              <FeatureCard
                title="Atmosphere"
                accent="text-cyan-200"
                details={[
                  "Flames + lightning interplay",
                  "Cosmic battlefield storms",
                  "Ganga luminescent cascade",
                ]}
              />
              <FeatureCard
                title="Soundscape"
                accent="text-violet-200"
                details={[
                  "Damru thunder pulses",
                  "Chants: Har Har Mahadev",
                  "Chants: Om Namah Shivaya",
                ]}
              />
            </div>
          </div>
        </header>

        <section className="relative z-10 flex-1 bg-[#04010d] px-6 pb-24 pt-16 sm:px-12 lg:px-24">
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-orange-400/10 via-transparent to-transparent blur-3xl" />
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="relative rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-orange-500/10 backdrop-blur-md">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-orange-500/10 via-transparent to-cyan-500/10 opacity-50" />
              <div className="relative z-10 flex flex-col gap-6">
                <header className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full bg-orange-500/20 shadow-inner shadow-orange-400/60 backdrop-blur">
                    <div className="h-full w-full animate-ping rounded-full bg-orange-400/40" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-orange-100/80">
                      Primary Prompt
                    </p>
                    <h2 className="text-lg font-semibold text-orange-200">
                      Production Blueprint
                    </h2>
                  </div>
                </header>
                <p className="text-sm text-slate-200/70">
                  Paste directly into your diffusion or video generation model to
                  steer composition, motion, and ambience.
                </p>
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/60 p-6 text-sm leading-relaxed text-slate-100/90 shadow-inner shadow-black/60 transition hover:border-orange-400/40 hover:shadow-orange-500/30">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,166,0,0.12),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <pre className="whitespace-pre-wrap font-sans text-base leading-relaxed">
                    {promptText}
                  </pre>
                </div>
              </div>
            </article>

            <aside className="flex flex-col gap-8">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-900/40 backdrop-blur-md">
                <h3 className="text-lg font-semibold text-slate-100">
                  Key Cinematic Moments
                </h3>
                <ul className="mt-6 space-y-4 text-sm leading-relaxed text-slate-200/80">
                  <li className="flex gap-3">
                    <span className="mt-1 h-2 w-2 flex-none rounded-full bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,0.8)]" />
                    Opening shot sweeps across a trembling Mount Kailash as
                    rivers violently reverse course.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-2 w-2 flex-none rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]" />
                    Lord Shiva descends with swirling matted locks, Ganga
                    radiating like liquid starlight.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-2 w-2 flex-none rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.8)]" />
                    Thunderous Tandav stomps fracture the battlefield as
                    energy waves cascade outward in slow motion.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-2 w-2 flex-none rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
                    Climactic finale bathes the cosmos in golden light while
                    chants reverberate in layered surround.
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-900/40 p-8 shadow-2xl shadow-emerald-500/20 backdrop-blur-md">
                <h3 className="text-lg font-semibold text-slate-100">
                  Motion &amp; Sound Design Notes
                </h3>
                <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-200/75">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-emerald-200/70">
                      Motion
                    </p>
                    <p>
                      Alternate between macro slow-motion beats and wide cosmic
                      vistas. Layer particle simulations for embers, ash, and
                      astral sparks synced with the damru rhythm.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-emerald-200/70">
                      Lighting
                    </p>
                    <p>
                      Use tri-toned lighting: infernal amber from the flames,
                      icy blue lightning arcs, and violets for divine energy
                      halos around Mahakal&apos;s aura.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-emerald-200/70">
                      Audio
                    </p>
                    <p>
                      Blend deep temple drums with layered chants in
                      5.1-surround. Accentuate each Trishul strike with sub-bass
                      impacts and echoing shankha overtones.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <footer className="relative z-10 px-6 pb-16 sm:px-12 lg:px-24">
          <div className="mx-auto flex max-w-5xl flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 px-8 py-10 text-sm text-slate-200/80 shadow-2xl shadow-slate-900/60 backdrop-blur-lg sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-orange-200/80">
                Invocation
              </p>
              <h3 className="mt-3 text-lg font-semibold text-slate-100">
                Chant as you render: “Har Har Mahadev • Om Namah Shivaya”
              </h3>
            </div>
            <p className="max-w-xl text-sm text-slate-200/70">
              Let the Tandav dissolve all negativity. When the final frame fades,
              the universe should shimmer with renewed balance and awakened
              devotion.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}

type FeatureCardProps = {
  title: string;
  accent: string;
  details: string[];
};

function FeatureCard({ title, accent, details }: FeatureCardProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/50 p-6 shadow-xl shadow-black/50 backdrop-blur-md">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_70%)] opacity-60" />
      <div className="relative z-10 flex h-full flex-col gap-4">
        <h3 className={`text-sm uppercase tracking-[0.3em] ${accent}`}>
          {title}
        </h3>
        <ul className="space-y-2 text-sm text-slate-200/80">
          {details.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-left"
            >
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-white/80 shadow-[0_0_10px_rgba(255,255,255,0.6)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
