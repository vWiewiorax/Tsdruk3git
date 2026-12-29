import type { Metadata } from 'next'
import PrivacyPage from '@/components/PrivacyPage'

export const metadata: Metadata = {
  title: 'Polityka prywatności',
  robots: { index: false, follow: false },
}

export default function Page() {
  return <PrivacyPage />
}
