interface SectionHeadingProps {
  number: string
  title: string
}

export function SectionHeading({ number, title }: SectionHeadingProps) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <span className="font-mono text-lime-300 text-xl md:text-2xl">{number}.</span>
      <h2 className="text-2xl md:text-3xl font-bold text-white whitespace-nowrap">{title}</h2>
      <div className="h-[1px] bg-neutral-800 w-full max-w-[300px] ml-4" />
    </div>
  )
}
