import VerifyCodeForm from '@/components/auth/VerifyCodeForm';
import Image from 'next/image';

export const metadata = {
  title: 'Verify Code - Storage Scholars',
  description: 'Enter verification code.',
};

export default function VerifyCodePage() {
  return (
 <main className="min-h-screen flex bg-white">
      {/* Left Side - Image */}
      <div className="hidden lg:block w-1/2 relative bg-gray-100">
         <Image 
            src="/images/verify-code.png"
            alt="Students Moving"
            fill
            className="object-cover p-4 rounded-xl!"
            priority
         />
      </div>
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white">
        <VerifyCodeForm />
      </div>
    </main>
  );
}
