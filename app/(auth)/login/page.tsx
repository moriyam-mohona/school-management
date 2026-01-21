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
            src="/images/login.png"
            alt="Students Moving"
            fill
            className="object-cover p-4 rounded-xl!"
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
