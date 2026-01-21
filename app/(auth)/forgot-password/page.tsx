import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm';
import Image from 'next/image';

export const metadata = {
  title: 'Forgot Password - Storage Scholars',
  description: 'Reset your password.',
};

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen flex bg-white">
        {/* Left Side - Image */}
  <div className="hidden lg:block w-1/2 relative bg-gray-100">
         <Image 
            src="/images/forget-password.png"
            alt="Students Moving"
            fill
            className="object-cover p-4 rounded-xl!"
            priority
         />
      </div>
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white">
        <ForgotPasswordForm />
      </div>
    </main>
  );
}
