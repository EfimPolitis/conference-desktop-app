import { CreateConferencePage } from '@/components/pages'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/create-conference/')({
  component: RouteComponent
})

function RouteComponent() {
  return <CreateConferencePage />
}
