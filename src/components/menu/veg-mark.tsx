/** Indian food-label convention: green square with a dot for veg, red square with a triangle for non-veg. */
export function VegMark({ veg, className = "" }: { veg: boolean; className?: string }) {
  return (
    <span
      role="img"
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
      title={veg ? "Vegetarian" : "Non-vegetarian"}
      className={`inline-grid size-[18px] shrink-0 bg-surface place-items-center rounded-[3px] border-2 ${
        veg ? "border-veg" : "border-nonveg"
      } ${className}`}
    >
      <span
        className={veg ? "size-2 rounded-full bg-veg" : "size-2 bg-nonveg [clip-path:polygon(50%_0,100%_100%,0_100%)]"}
      />
    </span>
  );
}
