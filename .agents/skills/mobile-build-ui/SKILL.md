---
name: mobile-build-ui
description: Build or change anything the user sees in this app, such as a screen, a form, a list, a dialog, styling or a shared component. Looks up the existing components, with their props and examples, before any markup is written, so they are reused instead of rebuilt.
---

# Build UI

Every shared component in `src/components/` has stories in Storybook that say
when to use it and show its props.

1. Before editing any file, look up what exists. None of these needs a running
   Storybook:

   ```sh
   pnpm exec storybook tools docs list
   pnpm exec storybook tools docs show --id <id>
   git grep -nE '^(export )?function [A-Z]' -- src/features
   ```

   The last command finds components that a single feature has kept to itself.
   They have no stories, so read the ones whose name fits.

   `docs show` lists the props of React Native first, the component's own props
   last. Import a component from its file, `@/components/...`, not from the
   package name that the examples show.

2. For each piece of the UI take the first of these that fits:
   - an existing component, with the props its docs show
   - a new variant of an existing component, when the difference is visual and
     other screens could use it
   - a component of another feature: move the part you both need to
     `src/components/`, give it stories, and use it in both places
   - a react-native-reusables primitive:
     `pnpm dlx @react-native-reusables/cli@0.7.1 add <name>`
   - a new component in `src/features/<feature>/`

   Don't add a prop that only one caller needs: two similar components are
   better than one that serves everybody.

3. In a screen, use NativeWind for layout (`flex-row`, `gap-*`, `p-*`). Colours,
   type and borders come from components. Every screen body is a `Screen`; a
   screen that loads data uses `Skeleton`, `EmptyState` and `ErrorState`.

4. When you add or change a component in `src/components/`, read
   `pnpm exec storybook skills write-stories` and write `<Name>.stories.tsx` next
   to it. Where that text differs from this skill, this skill wins:
   - only components in `src/components/` get stories; screens are tested with MSW
   - when to use the component, and what to use instead, goes in a doc comment on
     `meta`, not in the component's file. `docs list` shows its first 90
     characters, so both must fit in them
   - stories import the component through `@/components/` and use nothing from
     `src/features/`
   - no `subcomponents`: they repeat every React Native prop for each part. Show
     the parts together in a story instead
   - stories have no play functions; test interactions with React Native Testing
     Library

5. End your reply with the components you reused, the ones you added, and for each
   added one why nothing existing fitted.

Done when:

- after `pnpm run format`, these pass: `pnpm run typecheck`, `pnpm run lint`,
  `pnpm run check-agents` and `pnpm run test`, which also renders every story
- a screen you changed works on the Android emulator (`pnpm run android`):
  Storybook shows the browser's rendering, not the device's
