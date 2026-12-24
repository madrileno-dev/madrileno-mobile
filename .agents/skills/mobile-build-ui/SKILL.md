---
name: mobile-build-ui
description: Build or change anything the user sees in this app, such as a screen, a form, a list, a dialog, styling or a shared component. Looks up the existing components before any markup is written, so they are reused instead of rebuilt.
---

# Build UI

1. Before editing any file, read `COMPONENTS.md`: it lists every shared component
   and says when to use it. Then find the components that a single feature has
   kept to itself:

   ```sh
   git grep --untracked -nE '^(export )?function [A-Z]' -- src/features
   ```

   Open the file of each one that fits, to see its props. To see one from the
   list in use, `git grep` its path.

2. For each piece of the UI take the first of these that fits:
   - an existing component, with the props it has
   - an existing component with one more prop or variant, when that alone covers
     the difference: another look, or a part that can be left out
   - a component of another feature. If it shows that feature's data, import it
     from there. Otherwise move the part you both need to
     `src/components/` and use it in both places
   - a react-native-reusables primitive:
     `yes n | pnpm dlx @react-native-reusables/cli@0.7.1 add <name>`, which keeps
     the files you already have
   - a new component in `src/features/<feature>/`

   Don't copy a component to change one thing in it. Write a second one when the
   two differ in structure or behaviour, so that sharing would take several props
   that only one caller uses.

3. In a screen, use NativeWind for layout (`flex-row`, `gap-*`, `p-*`). Colours,
   type and borders come from components, or from the theme's tokens
   (`bg-background`) where no component fits. Every screen body is a `Screen`; a
   `FlashList` goes in a `<View className="flex-1 bg-background">` instead. The
   result of an action is a toast: call `toast` from `sonner-native`. A screen
   that loads data shows, for a query:
   - `isPending`: `ListSkeleton` or `Skeleton`, in a `Screen`
   - `data === undefined`: `ErrorState`, with `onRetry={() => void refetch()}`
   - loaded, but empty: `EmptyState`, in a `FlashList` as `ListEmptyComponent`
   - `isError` while there is data: `StaleBanner` next to the old data, with
     `onRetry` and `retrying={isFetching}`, also in a list with pull to refresh:
     not everyone can make that gesture
   - more pages: in `onEndReached`, call `fetchNextPage` only when
     `hasNextPage && !isFetching && !isError`. It would cancel a running refresh,
     and `FlashList` calls `onEndReached` again after a failure, without end

   A new screen gets its header title from a `<Stack.Screen name="…">` in the
   `_layout.tsx` of its group, which is `app/(app)/_layout.tsx` for a signed-in
   screen. This also holds for a file in a subfolder (`name="lots/[id]"`): a
   `_layout.tsx` of its own would add a second header.

4. When you add or change a component in `src/components/`, start its file with a
   `/** … */` comment that says when to use it and what to use instead, then run
   `pnpm run list-components`.

5. End your reply with the components you reused, the ones you added, and for each
   added one why nothing existing fitted.

Done when:

- in a fresh checkout, and after adding, renaming or removing a file in `app/`,
  you ran `pnpm run routes:types`; without it `typecheck` fails on files you
  didn't touch or doesn't know the new route
- after `pnpm run format`, these pass: `pnpm run typecheck`, `pnpm run lint`,
  `pnpm run check-agents` and `pnpm run test`
- a screen you changed works on the Android emulator (`pnpm run android`), in
  light and dark mode
