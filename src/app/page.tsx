
import { redirect } from 'next/navigation';

export default function Home() {
  // Redirect to the login page by default. 
  // The login page will handle routing for authenticated users.
  redirect('/login');
}
