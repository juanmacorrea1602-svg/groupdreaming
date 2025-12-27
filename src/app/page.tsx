import { redirect } from 'next/navigation';

export default function Home() {
  // Redirect to the dashboard page, which serves as the main landing page for logged in users.
  redirect('/mis-grupos');
}
