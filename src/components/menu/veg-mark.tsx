/** Indian food-label convention: green square for veg, red for non-veg. */
export function VegMark({ veg, className = "" }: { veg: boolean; className?: string }) {
  return (
    <span
      role="img"
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
      title={veg ? "Vegetarian" : "Non-vegetarian"}
      className={`inline-grid size-4 shrink-0 place-items-center rounded-[3px] border-2 ${
        veg ? "border-green-600" : "border-red-600"
      } ${className}`}
    >
      <span className={`size-1.5 rounded-full ${veg ? "bg-green-600" : "bg-red-600"}`} />
    </span>
  );
}
