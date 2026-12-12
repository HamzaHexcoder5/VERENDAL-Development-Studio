// Minimal class-name joiner. The UI components in components/ui were written
// against shadcn's `cn`, but this project has no clsx/tailwind-merge dependency
// and the class lists never conflict, so a plain filter-and-join is enough.
export function cn(...values) {
  return values.filter(Boolean).join(' ');
}
