import Image from 'next/image';
import LoginForm from '@/components/auth/LoginForm';

export const metadata = {
  title: 'Login - Storage Scholars',
  description: 'Log in to your account.',
};

export default function LoginPage() {
  return (
    <main className="min-h-screen flex bg-white">
      {/* Left Side - Image */}
      <div className="hidden lg:block w-1/2 relative bg-gray-100">
         <Image 
            src="https://images.unsplash.com/photo-1596495577886-d920f1fb7238?q=80&w=2074&auto=format&fit=crop"
            alt="Students Moving"
            fill
            className="object-cover"
            priority
         />
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white">
        <LoginForm />
      </div>
    </main>
  );
}
