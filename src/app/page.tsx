import { redirect } from 'next/navigation';

export default function Home() {
  // Redirect to the about us page, which serves as the main landing page.
  redirect('/sobre-nosotros');
}
