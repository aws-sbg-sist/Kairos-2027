import { redirect } from 'next/navigation';

export default function LegacyTrackSubrouteRedirect() {
  redirect('/tracks');
}
