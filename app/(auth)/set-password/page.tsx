import SetPasswordForm from '@/components/auth/SetPasswordForm';

export const metadata = {
  title: 'Set Password - Storage Scholars',
  description: 'Set a new password.',
};

export default function SetPasswordPage() {
  return (
    <main className="min-h-screen flex bg-white">
      <div className="hidden lg:flex w-1/2 bg-gray-50 items-center justify-center p-12">
         <img 
            src="https://cdn3d.iconscout.com/3d/premium/thumb/reset-password-6029304-4996452.png" 
            alt="Set Password"
            className="max-w-md w-full object-contain"
         />
      </div>
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white">
        <SetPasswordForm />
      </div>
    </main>
  );
}
