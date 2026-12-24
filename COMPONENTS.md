# Shared components

Look here before you write markup, then open the component's file for its props.

Generated from the comment at the top of each file in `src/components/`. After a
change there, run `pnpm run list-components`.

- `@/components/BrandTitle`: The logo and app name. Already in the main header. Exports `BrandTitle`.
- `@/components/EmptyState`: A list or screen that loaded and has nothing to show. When loading failed use ErrorState. Exports `EmptyState`.
- `@/components/ErrorState`: Data that could not be loaded. When older data is still on screen use StaleBanner. Exports `ErrorState`.
- `@/components/Field`: Label, control and error of one form input. Every input in a form goes in a Field. Exports `Field`, `useFieldError`, `FieldInput`, `FieldLabel`, `FieldError`.
- `@/components/ListSkeleton`: A list of cards loading for the first time, in a Screen. For other shapes use Skeleton. Exports `ListSkeleton`.
- `@/components/RootErrorBoundary`: What the user sees when a screen throws. Already exported by the root layout. Exports `RootErrorBoundary`.
- `@/components/Screen`: The body of every screen except a FlashList. Set `scroll` for long content and `form` when it has inputs. Exports `Screen`.
- `@/components/StaleBanner`: A failed refresh while older data stays on screen. With no data use ErrorState. Exports `StaleBanner`.
- `@/components/ui/badge`: A short status or category. Not pressable; use Button for actions. Exports `Badge`, `badgeTextVariants`, `badgeVariants`.
- `@/components/ui/button`: Starts an action. Its label goes in Text. To open another screen wrap it in an expo-router Link with `asChild`. Exports `Button`, `buttonTextVariants`, `buttonVariants`.
- `@/components/ui/card`: One item of a collection, or one topic on a screen. Not a wrapper for a whole screen. Exports `Card`, `CardContent`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle`.
- `@/components/ui/dialog`: A short task or a confirmation over the current screen. A longer flow gets its own screen. Exports `Dialog`, `DialogClose`, `DialogContent`, `DialogDescription`, `DialogFooter`, `DialogHeader`, `DialogOverlay`, `DialogPortal`, `DialogTitle`, `DialogTrigger`.
- `@/components/ui/icon`: An icon from lucide-react-native. One that acts goes in a Button of size icon. The theme colours it. Exports `Icon`.
- `@/components/ui/input`: A text control. In a form use FieldInput, which announces the error. Exports `Input`.
- `@/components/ui/label`: The text of a control outside a form. In a form use FieldLabel. Exports `Label`.
- `@/components/ui/native-only-animated-view`: The enter and exit animation of Dialog. Not for use in screens. Exports `NativeOnlyAnimatedView`.
- `@/components/ui/separator`: A line between groups of content. For space alone use gap classes. Exports `Separator`.
- `@/components/ui/skeleton`: Content that is loading for the first time, in the shape it will have. For a list of cards use ListSkeleton. Exports `Skeleton`.
- `@/components/ui/text`: All text. Pick a variant instead of setting size and weight. Exports `Text`, `TextClassContext`.
