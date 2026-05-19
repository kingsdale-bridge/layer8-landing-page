const Logo = ({ className = '' }) => (
  <div className={`inline-flex flex-col items-start ${className}`.trim()} aria-label="Layer 8 home">
    <span className="text-2xl font-semibold tracking-[-0.08em] text-[#111111] sm:text-[1.75rem]">
      layer<span className="relative inline-block">8<span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-[#F59C4D]" aria-hidden="true" /></span>
    </span>
  </div>
)

export default Logo
