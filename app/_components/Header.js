import Navigation from '@/app/_components/Navigation';
import { auth } from "../_lib/auth";
import Logo from '@/app/_components/Logo';

export default async function Header() {
  const session = await auth();

  return (
    <header className='border-b border-primary-900 px-8 py-5'>
      <div className='flex justify-between items-center max-w-7xl mx-auto'>
        <Logo />
        <Navigation session={session} />
      </div>
    </header>
  );
}

