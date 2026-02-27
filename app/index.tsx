import { Redirect } from 'expo-router'

/**
 * Root index - redirects to main tabs
 */
export default function Index() {
  return <Redirect href="/(tabs)" />
}
