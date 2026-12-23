import preview from '../../../.storybook/preview'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Text } from '@/components/ui/text'

/** One item of a collection, or one topic on a screen. Not a wrapper for a whole screen. */
const meta = preview.meta({ component: Card })

export const Default = meta.story({
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Order 1042</CardTitle>
        <CardDescription>Placed on 3 March</CardDescription>
      </CardHeader>
      <CardContent>
        <Text>Two items, 48.00 EUR</Text>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm">
          <Text>View</Text>
        </Button>
      </CardFooter>
    </Card>
  ),
})
