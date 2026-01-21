import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm';

export const metadata = {
  title: 'Forgot Password - Storage Scholars',
  description: 'Reset your password.',
};

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen flex bg-white">
      <div className="hidden lg:flex w-1/2 bg-gray-50 items-center justify-center p-12">
         {/* Using a placeholder or the lock 3d illustration from mockup if available. 
             For now, standard placeholder or just clean background. */}
         <img 
            src="https://cdn3d.iconscout.com/3d/premium/thumb/forgot-password-4438367-3682977.png"
            alt="Forgot Password"
            className="max-w-md w-full object-contain"
         />
      </div>
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white">
        <ForgotPasswordForm />
      </div>
    </main>
  );
}
