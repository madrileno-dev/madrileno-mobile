/**
 * The body of every screen except a FlashList. Set `scroll` for long content and `form` when
 * it has inputs.
 */
import type { ReactNode } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { cn } from '@/lib/utils'

interface ScreenProps {
  children: ReactNode
  scroll?: boolean
  form?: boolean
  className?: string
}

// The Stack header owns the top inset. `form` adds keyboard avoidance.
export function Screen({ children, scroll = false, form = false, className }: ScreenProps) {
  const insets = useSafeAreaInsets()
  const padding = {
    paddingBottom: insets.bottom,
    paddingLeft: insets.left,
    paddingRight: insets.right,
  }
  const body = scroll ? (
    <ScrollView
      contentContainerClassName={cn('p-4 gap-4', className)}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  ) : (
    <View className={cn('flex-1 p-4 gap-4', className)}>{children}</View>
  )
  const inner = form ? (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
    >
      {body}
    </KeyboardAvoidingView>
  ) : (
    body
  )
  return (
    <View className="flex-1 bg-background" style={padding}>
      {inner}
    </View>
  )
}
