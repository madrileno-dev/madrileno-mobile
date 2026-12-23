import preview from '../../../.storybook/preview'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Text } from '@/components/ui/text'

/**
 * A short task or a confirmation over the current screen. A longer flow gets its
 * own screen.
 */
const meta = preview.meta({
  component: Dialog,
})

export const Default = meta.story({
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Text>Archive</Text>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Archive this order?</DialogTitle>
          <DialogDescription>You can restore it later.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">
              <Text>Cancel</Text>
            </Button>
          </DialogClose>
          <Button>
            <Text>Archive</Text>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
})
