## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Code Style

- Use `/ponytail` for every coding task; use its default `full` mode unless the task specifies another level.
- Prefer Tailwind utility classes for styling. Use CSS when it makes the implementation meaningfully shorter or easier to read, such as for complex selectors or reusable animations.
- Create reusable components when the same UI or behavior is used in multiple places, or when reuse is a clear part of the task. Keep one-off elements local; do not add abstractions just in case.
- Keep static structured content, such as card, slider, and page data arrays, in `src/entities/`; export it and import it into pages or components. Keep rendering and presentation in components.
- Avoid arbitrary CSS values. Use `rem` for fixed dimensions and spacing, and use responsive units when the value should respond to the viewport or its container. Put shared colors and other design tokens in the common stylesheet as CSS variables, then reuse them.
- Keep changes focused: fix the underlying cause, reuse existing project utilities and dependencies, and avoid speculative features, extra abstractions, and new dependencies without a concrete need.
- Use `Image` from `astro:assets` for images, with an explicit `loading` value: `eager` for critical or initially visible images, `lazy` for the rest.
- Use semantic HTML throughout: choose elements by meaning, preserve heading order and page landmarks, and provide accessible names and appropriate alt text. Do not use generic elements when a suitable semantic element exists.
- For non-trivial behavior, run the narrowest relevant check after changing it. Do not add tests for trivial, self-evident changes.

## Design References

- When a Figma design is available, inspect it with the Figma Bridge MCP and use it as the source of truth. When given only a screenshot, reproduce it faithfully rather than inventing a different design.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
