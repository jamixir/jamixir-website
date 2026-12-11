// booktabs: a heavy rule above the header and below the last row, a light one under the header.
// Below 640px every row stacks and each cell shows its column name from data-label.
export const table = {
  table: "w-full border-collapse text-left max-sm:border-t-2 max-sm:border-foreground",
  thead: "border-b border-t-2 border-foreground max-sm:hidden",
  th: "py-3 pr-6 text-left align-bottom text-sm font-semibold last:pr-0",
  tr: "border-b border-border last:border-b-2 last:border-foreground max-sm:grid max-sm:gap-2 max-sm:py-4",
  td: "py-4 pr-6 text-left align-top last:pr-0 max-sm:p-0 max-sm:before:block max-sm:before:text-xs max-sm:before:font-medium max-sm:before:text-muted-foreground max-sm:before:content-[attr(data-label)]",
};
