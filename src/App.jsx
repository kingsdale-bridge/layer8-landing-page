import Logo from './components/Logo'
import SectionHeading from './components/SectionHeading'
import ServiceCard from './components/ServiceCard'

const services = [
  {
    title: 'Network consulting',
    description:
      'Clear design input, sharp troubleshooting and sensible improvement plans for networks that need to perform properly.',
    bullets: ['Network design and troubleshooting', 'Routing, switching, BGP, VPNs and segmentation', 'Network reviews with practical next steps'],
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 7h14" />
        <path d="M12 7v10" />
        <path d="M7 17h10" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
        <circle cx="12" cy="7" r="2" />
      </svg>
    ),
  },
  {
    title: 'Firewall and security',
    description:
      'Policy reviews, migrations and tidy-up work that reduce risk without turning every change into a drama.',
    bullets: ['Juniper SRX, Cisco ASA/FTD and FortiGate', 'NAT, VPN, rule clean-up and migration support', 'Secure network design and policy reviews'],
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-3z" />
        <path d="M9.5 12l1.7 1.7L15 10" />
      </svg>
    ),
  },
  {
    title: 'Cloud connectivity',
    description:
      'Hybrid networking patterns that make AWS and Azure feel joined-up rather than bolted on.',
    bullets: ['AWS and Azure network connectivity', 'VPN, Direct Connect and ExpressRoute style designs', 'Private endpoints and secure access patterns'],
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 18h10a4 4 0 0 0 .8-7.92A5.5 5.5 0 0 0 7.5 8 4.5 4.5 0 0 0 7 18z" />
        <path d="M9 14l3-3 3 3" />
        <path d="M12 11v7" />
      </svg>
    ),
  },
  {
    title: 'Infrastructure automation',
    description:
      'Automation that removes repetitive technical chores and leaves teams with cleaner, calmer operating rhythms.',
    bullets: ['Scripts, workflows and integrations', 'Operational tooling for IT teams and consultancies', 'Practical automation for real-world processes'],
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 6h8" />
        <path d="M6 12h12" />
        <path d="M10 18h4" />
        <path d="M4 6h1" />
        <path d="M19 6h1" />
        <path d="M4 12h1" />
        <path d="M19 12h1" />
        <path d="M7 18H4" />
        <path d="M20 18h-3" />
      </svg>
    ),
  },
  {
    title: 'Specialist technical support',
    description:
      'Experienced extra hands for ad hoc work, project delivery and the documentation that makes handover painless.',
    bullets: ['Ad hoc engineering support', 'Project-based consulting and delivery support', 'Documentation, diagrams and knowledge transfer'],
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 6h16" />
        <path d="M4 12h10" />
        <path d="M4 18h7" />
        <path d="M17 10l3 3-3 3" />
      </svg>
    ),
  },
]

const reasons = [
  'Senior hands-on engineering experience',
  'Practical advice, not theory',
  'Clear documentation and diagrams',
  'Works with businesses, MSPs and consultancies',
  'Flexible ad hoc or project-based support',
]

const useCases = [
  'You need firewall rules reviewed before a migration',
  'Your cloud network design is getting messy',
  'You need help with BGP, VPNs, NAT or routing issues',
  'Your IT team is stuck with repetitive manual tasks',
  'Your consultancy needs extra hands for delivery',
]

const advancedCapabilities = [
  'Secure infrastructure and high-assurance environments',
  'Cloud network integrations with controlled access patterns',
  'HSM and key management platforms, including Thales payShield and CipherTrust Manager',
  'Support for regulated and security-sensitive systems',
]

const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'Why Layer 8', href: '#why-layer-8' },
  { label: 'Use cases', href: '#use-cases' },
  { label: 'Contact', href: '#contact' },
]

const ButtonLink = ({ href, children, variant = 'primary' }) => {
  const styles =
    variant === 'primary'
      ? 'bg-[#111111] text-white hover:bg-[#2A2A2A]'
      : 'border border-[#D9D2CA] bg-white text-[#111111] hover:border-[#111111]'

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${styles}`}
    >
      {children}
    </a>
  )
}

function App() {
  const year = new Date().getFullYear()

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#111111]">
      <header className="sticky top-0 z-50 border-b border-[#E8E1D9]/80 bg-[#F7F3EE]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <a href="#top" className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]">
            <Logo />
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm font-medium text-[#3F3F3F] transition hover:text-[#111111]">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ButtonLink href="#contact">Book a call</ButtonLink>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(circle_at_top_left,_rgba(245,156,77,0.22),_transparent_40%),radial-gradient(circle_at_top_right,_rgba(17,17,17,0.08),_transparent_30%)]" aria-hidden="true" />
          <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-28">
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full border border-[#E8E1D9] bg-white/80 px-4 py-2 text-sm font-medium text-[#3F3F3F] shadow-sm">
                Network, security, cloud and automation consulting
              </span>
              <h1 className="mt-8 text-5xl font-semibold tracking-[-0.06em] text-[#111111] sm:text-6xl lg:text-7xl">
                Senior network and automation help, without the full-time hire
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4B4B4B] sm:text-xl">
                Layer 8 helps businesses and consultancies design, troubleshoot and improve networks, firewalls, cloud connectivity and technical workflows.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <ButtonLink href="#contact">Book a call</ButtonLink>
                <ButtonLink href="#services" variant="secondary">View services</ButtonLink>
              </div>
              <div className="mt-10 flex flex-wrap gap-3 text-sm text-[#3F3F3F]">
                <span className="rounded-full border border-[#E8E1D9] bg-white px-4 py-2">Ad hoc support</span>
                <span className="rounded-full border border-[#E8E1D9] bg-white px-4 py-2">Project delivery</span>
                <span className="rounded-full border border-[#E8E1D9] bg-white px-4 py-2">MSP and consultancy overflow</span>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="relative w-full max-w-xl rounded-[2rem] border border-[#E8E1D9] bg-white p-8 shadow-[0_30px_80px_-35px_rgba(17,17,17,0.25)]">
                <div className="absolute -left-5 top-10 h-16 w-16 rounded-3xl bg-[#F59C4D]" aria-hidden="true" />
                <div className="absolute -right-6 bottom-12 h-24 w-24 rounded-full border-8 border-white bg-[#111111]" aria-hidden="true" />
                <div className="relative rounded-[1.5rem] border border-dashed border-[#E8E1D9] bg-[#FCFAF7] p-6">
                  <div className="flex items-center justify-between">
                    <Logo className="scale-90 origin-left" />
                    <span className="rounded-full bg-[#FDE7D4] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#7A4A1D]">
                      Practical by design
                    </span>
                  </div>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {[
                      ['Network clarity', 'Design, review and troubleshoot with less guesswork.'],
                      ['Security that fits', 'Tidy policy, clean rules and safer connectivity.'],
                      ['Automation that sticks', 'Useful tooling that teams will actually keep using.'],
                      ['Human layer included', 'Technical decisions explained in plain English.'],
                    ].map(([title, copy]) => (
                      <div key={title} className="rounded-2xl border border-[#EEE7DF] bg-white p-4">
                        <h2 className="text-base font-semibold tracking-[-0.03em] text-[#111111]">{title}</h2>
                        <p className="mt-2 text-sm leading-6 text-[#4B4B4B]">{copy}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Services"
            title="Senior technical support where it actually counts"
            description="Layer 8 is built for teams that need proper technical depth, clear communication and the flexibility to bring in senior help when the work demands it."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </section>

        <section id="why-layer-8" className="border-y border-[#E8E1D9] bg-white/70">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <SectionHeading
              eyebrow="Why Layer 8"
              title="Good technical work, explained properly"
              description="The name is a nod to the human layer in networking. The job is not just fixing packets and policies. It is making sure the technical side lines up with the outcome the business actually needs."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {reasons.map((reason) => (
                <div key={reason} className="rounded-3xl border border-[#E8E1D9] bg-[#FCFAF7] p-6">
                  <p className="text-base font-medium leading-7 text-[#111111]">{reason}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="use-cases" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Use cases"
            title="A few signs it might be time to call Layer 8"
            description="If any of these sound familiar, you probably do not need another generic consultancy deck. You need someone who can get into the weeds and sort it."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {useCases.map((item, index) => (
              <article key={item} className="flex min-h-[14rem] flex-col justify-between rounded-3xl border border-[#E8E1D9] bg-white p-6 shadow-[0_16px_40px_-32px_rgba(17,17,17,0.4)]">
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F59C4D]">0{index + 1}</span>
                <p className="mt-10 text-lg font-medium leading-8 text-[#111111]">{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#111111] text-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <SectionHeading
              eyebrow="Advanced infrastructure support"
              title="Specialist capability for secure and regulated environments"
              description="Layer 8 can also support more specialised infrastructure work, including secure platforms, cloud integrations and key management-heavy environments."
            />
            <div className="grid gap-4">
              {advancedCapabilities.map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-base leading-7 text-white/90">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
          <div className="rounded-[2rem] border border-[#E8E1D9] bg-white px-8 py-10 shadow-[0_24px_70px_-36px_rgba(17,17,17,0.25)] sm:px-12 sm:py-14">
            <SectionHeading
              eyebrow="Get in touch"
              title="Need senior technical help without adding headcount?"
              description="Whether you need a short burst of troubleshooting, a project partner or a safe pair of hands for delivery, Layer 8 can help."
            />
            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F59C4D]">Start with a conversation</p>
                <a href="mailto:hello@layer8.network" className="mt-2 inline-block text-lg font-semibold text-[#111111] underline decoration-[#F59C4D] underline-offset-4">
                  hello@layer8.network
                </a>
              </div>
              <ButtonLink href="mailto:hello@layer8.network">Book a call</ButtonLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E8E1D9] bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 text-sm text-[#4B4B4B] lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div>
            <Logo className="mb-4" />
            <p className="max-w-md leading-7">
              Practical network, security, cloud connectivity and automation consulting for businesses that need senior technical help without the overhead of a full-time hire.
            </p>
          </div>
          <div className="space-y-2 text-left lg:text-right">
            <p>
              <a href="mailto:hello@layer8.network" className="transition hover:text-[#111111]">hello@layer8.network</a>
            </p>
            <p>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="transition hover:text-[#111111]">
                LinkedIn placeholder
              </a>
            </p>
            <p>© {year} Layer 8. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
