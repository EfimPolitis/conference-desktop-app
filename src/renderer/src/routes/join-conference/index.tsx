import { JoinConferencePage } from '@/components/pages'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/join-conference/')({
  component: RouteComponent
})

function RouteComponent() {
  return <JoinConferencePage />
}
