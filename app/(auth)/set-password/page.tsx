import SetPasswordForm from '@/components/auth/SetPasswordForm';
import Image from 'next/image';

export const metadata = {
  title: 'Set Password - Storage Scholars',
  description: 'Set a new password.',
};

export default function SetPasswordPage() {
  return (
 <main className="min-h-screen flex bg-white">
      {/* Left Side - Image */}
      <div className="hidden lg:block w-1/2 relative bg-gray-100">
         <Image
            src="/images/set-password.png"
            alt="Students Moving"
            fill
            className="object-contain p-4 rounded-xl!"
            priority
         />
      </div>
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white">
        <SetPasswordForm />
      </div>
    </main>
  );
}
