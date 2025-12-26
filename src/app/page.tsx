import { redirect } from 'next/navigation';

export default function Home() {
  const isAuthenticated = true; // This should be dynamic
  
  if (isAuthenticated) {
    redirect('/mis-grupos');
  }
  
  redirect('/sobre-nosotros');
}
