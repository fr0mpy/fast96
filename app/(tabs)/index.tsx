import { View, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Text, Heading } from '@/ui/components/primitives/text'
import { Button } from '@/ui/components/form/button'
import { Card } from '@/ui/components/display/card'

/**
 * Home tab screen
 */
export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1 p-4">
        {/* Header */}
        <View className="mb-6">
          <Heading level={1}>Welcome</Heading>
          <Text color="muted" className="mt-1">
            Fast96 Health Dashboard
          </Text>
        </View>

        {/* Neumorphic Card Example */}
        <Card variant="neu-raised" className="mb-4">
          <Card.Header>
            <Card.Title>Neumorphic Card</Card.Title>
            <Card.Description>
              A card with raised neumorphic styling
            </Card.Description>
          </Card.Header>
          <Card.Content>
            <Text>
              This card demonstrates the neumorphic raised style with soft
              shadows.
            </Text>
          </Card.Content>
          <Card.Footer>
            <Button variant="primary" size="sm">
              Learn More
            </Button>
          </Card.Footer>
        </Card>

        {/* Flat Neumorphic Card */}
        <Card variant="neu-flat" className="mb-4">
          <Card.Header>
            <Card.Title>Flat Neumorphic</Card.Title>
            <Card.Description>
              A flat neumorphic style variant
            </Card.Description>
          </Card.Header>
          <Card.Content>
            <Text>
              This card uses the flat neumorphic style with subtle borders.
            </Text>
          </Card.Content>
        </Card>

        {/* Button Variants */}
        <View className="mb-4">
          <Heading level={3} className="mb-3">
            Button Variants
          </Heading>

          <View className="gap-3">
            <Button variant="primary">Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="outline">Outline Button</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="neu-raised">Neumorphic Raised</Button>
            <Button variant="neu-flat">Neumorphic Flat</Button>
          </View>
        </View>

        {/* Typography Examples */}
        <View className="mb-4">
          <Heading level={3} className="mb-3">
            Typography
          </Heading>

          <Heading level={1}>Heading 1</Heading>
          <Heading level={2}>Heading 2</Heading>
          <Heading level={3}>Heading 3</Heading>
          <Heading level={4}>Heading 4</Heading>
          <Text variant="body" className="mt-2">
            Body text - Lorem ipsum dolor sit amet.
          </Text>
          <Text variant="body-sm" color="muted" className="mt-1">
            Small body text with muted color
          </Text>
          <Text variant="caption" className="mt-1">
            Caption text
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
