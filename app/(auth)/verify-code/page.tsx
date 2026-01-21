import VerifyCodeForm from '@/components/auth/VerifyCodeForm';

export const metadata = {
  title: 'Verify Code - Storage Scholars',
  description: 'Enter verification code.',
};

export default function VerifyCodePage() {
  return (
    <main className="min-h-screen flex bg-white">
      <div className="hidden lg:flex w-1/2 bg-gray-50 items-center justify-center p-12">
         <img 
            src="https://cdn3d.iconscout.com/3d/premium/thumb/otp-verification-5152140-4309040.png" 
            alt="Verify Code"
            className="max-w-md w-full object-contain"
         />
      </div>
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white">
        <VerifyCodeForm />
      </div>
    </main>
  );
}
