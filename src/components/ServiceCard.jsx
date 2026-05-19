const ServiceCard = ({ icon, title, description, bullets }) => (
  <article className="group flex h-full flex-col rounded-3xl border border-[#E8E1D9] bg-white/90 p-6 shadow-[0_18px_50px_-30px_rgba(17,17,17,0.25)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_24px_60px_-28px_rgba(17,17,17,0.3)]">
    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDE7D4] text-[#111111]">
      {icon}
    </div>
    <h3 className="text-xl font-semibold tracking-[-0.03em] text-[#111111]">{title}</h3>
    <p className="mt-3 text-sm leading-6 text-[#4B4B4B]">{description}</p>
    <ul className="mt-5 space-y-3 text-sm leading-6 text-[#111111]">
      {bullets.map((bullet) => (
        <li key={bullet} className="flex gap-3">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59C4D]" aria-hidden="true" />
          <span>{bullet}</span>
        </li>
      ))}
    </ul>
  </article>
)

export default ServiceCard
