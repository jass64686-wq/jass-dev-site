export function ExperienceDuration({
  className,
}: {
  className?: string
}) {
  return (
    <span className={className}>
      <span aria-hidden="true">4+</span>
      <span className="sr-only">4+ years</span>
    </span>
  )
}
