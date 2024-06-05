import { SkeletonStyles } from "./styles";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={SkeletonStyles({className})}
      {...props}
    />
  )
}