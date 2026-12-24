---
name: mobile-build-ui
description: Build or change anything the user sees in this app, such as a screen, a form, a list, a dialog, styling or a shared component. Looks up the existing components before any markup is written, so they are reused instead of rebuilt.
---

# Build UI

1. Before editing any file, read `COMPONENTS.md`: it lists every shared component
   and says when to use it. Then find the components that a single feature has
   kept to itself:

   ```sh
   git grep -nE '^(export )?function [A-Z]' -- src/features
   ```

   Open the file of each one that fits, to see its props, and
   `git grep "components/<Name>'"` to see it in use.

2. For each piece of the UI take the first of these that fits:
   - an existing component, with the props it has
   - a new variant of an existing component, when the difference is visual and
     other screens could use it
   - a component of another feature: move the part you both need to
     `src/components/` and use it in both places
   - a react-native-reusables primitive:
     `pnpm dlx @react-native-reusables/cli@0.7.1 add <name>`
   - a new component in `src/features/<feature>/`

   Don't add a prop that only one caller needs: two similar components are
   better than one that serves everybody.

3. In a screen, use NativeWind for layout (`flex-row`, `gap-*`, `p-*`). Colours,
   type and borders come from components. Every screen body is a `Screen`, except
   a `FlashList`. A screen that loads data uses `Skeleton` or `ListSkeleton`,
   `EmptyState`, `ErrorState` and `StaleBanner`. The result of an action is a
   toast: call `toast` from `sonner-native`.

4. When you add or change a component in `src/components/`, start its file with a
   `/** … */` comment that says when to use it and what to use instead, then run
   `pnpm run list-components`.

5. End your reply with the components you reused, the ones you added, and for each
   added one why nothing existing fitted.

Done when:

- after `pnpm run format`, these pass: `pnpm run typecheck`, `pnpm run lint`,
  `pnpm run check-agents` and `pnpm run test`
- a screen you changed works on the Android emulator (`pnpm run android`), in
  light and dark mode
