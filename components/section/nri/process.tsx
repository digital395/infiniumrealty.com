const steps = [
  {
    title: 'Share Your Requirements',
    text: 'Tell us your preferred configuration, location and budget through the form, a call or WhatsApp.',
  },
  {
    title: 'Shortlist a Project',
    text: 'Our team walks you through project details, floor plans, availability and pricing.',
  },
  {
    title: 'Visit or Connect Remotely',
    text: 'Visit the site on your next trip home, or have a family member visit on your behalf while we keep you updated.',
  },
  {
    title: 'Documentation & Booking',
    text: 'We guide you through paperwork and the booking process with complete transparency.',
  },
  {
    title: 'Stay Updated Until Handover',
    text: 'Receive regular progress updates until your home is delivered on time.',
  },
];

function Eyebrow({ children, light = true }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <span className={`h-px w-4 ${light ? 'bg-white/40' : 'bg-[#292566]/40'}`} />
      <span
        className={`text-[11px] font-medium tracking-[0.16em] uppercase sm:text-[12px] ${
          light ? 'text-white/60' : 'text-[#292566]/60'
        }`}
      >
        {children}
      </span>
    </div>
  );
}

function Process() {
  return (
    <section className="bg-white text-[#292566]">
      <div className="mx-auto max-w-360 px-6 py-16 sm:px-10 lg:px-14.5 lg:py-24">
        <Eyebrow light={false}>How It Works</Eyebrow>
        <h2 className="font-primary max-w-190 text-[34px] leading-[1.1] font-normal tracking-[-0.02em] sm:text-[42px] lg:text-[48px]">
          A Simple Path to Your New Home
        </h2>

        <ol className="mt-12 grid grid-cols-1 gap-0 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-[#292566]/25 py-7 lg:pr-2">
              <span className="font-primary text-[40px] leading-none font-normal text-[#292566]/25">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="font-primary mt-4 text-[19px] leading-[1.35] font-normal">
                {s.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.8] text-[#292566]/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
export default Process;
