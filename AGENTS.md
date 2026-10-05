# Constitution

## Styling: Tailwind scale over raw pixels

Use Tailwind scale classes for all sizing, never raw pixel values. `text-[72px]`, `px-[42px]`, `16px`, and similar arbitrary values are banned in specs, design docs, tasks, and code. Use the scale instead: `text-7xl` (not 72px), `text-2xl` (not 24px), `text-base` (not 16px), `rounded-lg` / `rounded-md` (not 8px / 6px), `border-4` (not 4px), spacing such as `px-10`, `pt-8`, `pb-16`, `mt-10`, `mt-4`, `size-0.5`, `tracking-widest`, `leading-tight`, `aspect-4/3`. Penpot pixel readouts are reference only and MUST be translated to the nearest scale class before being written into any artifact or component. Any deviation requiring an arbitrary value needs explicit user approval.
