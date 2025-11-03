import { ConferenceRoomPage } from '@/components/pages'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/conference-room/$conferenceId')({
  component: RouteComponent
})

function RouteComponent() {
  return <ConferenceRoomPage />
}
