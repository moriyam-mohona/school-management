'use client';

import React from 'react';
import { Form, Input, Button, message } from 'antd';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LeftOutlined } from '@ant-design/icons';
import { verifyCodeSchema, VerifyCodeInput } from '@/lib/validations';

const VerifyCodeForm = () => {
  const router = useRouter();

  const onFinish = (values: VerifyCodeInput) => {
    console.log('Verify Code:', values);
    message.success('Code verified');
    router.push('/set-password');
  };

   const createValidator = (name: keyof VerifyCodeInput) => async (_: any, value: any) => {
      try {
          // Flatten standard string check
           await (verifyCodeSchema.pick({ [name]: true } as any) as any).parseAsync({ [name]: value });
           return Promise.resolve();
      } catch (err: any) {
          const errorMessage = err?.errors?.[0]?.message || 'Invalid input';
          return Promise.reject(new Error(errorMessage));
      }
  };

  return (
    <div className="w-full max-w-md p-8">
      <Link href="/login" className="flex items-center gap-1 text-gray-500 mb-8 hover:text-black">
         <LeftOutlined /> Back to login
      </Link>
      
      <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Verify Code</h1>
          <p className="text-gray-500">Don&apos;t worry, happens to all of us. Enter your email below to recover your password</p>
      </div>

      <Form layout="vertical" size="large" onFinish={onFinish} requiredMark={false}>
        <Form.Item
          label={<span className="font-bold">Enter Code</span>}
          name="code"
          rules={[{ validator: createValidator('code') }]}
        >
          <div className="flex justify-between gap-2">
               {/* 
                 Ideally this would be a multi-input OTP component, but for simplicity
                 and AntD native limitation, using specific styled Input or simpler approach.
                 User asked for console log mainly. I'll use a single input styled to look split or just a standard input for now
                 to ensure functionality first, or better, the AntD OTP input if available in recent versions (5.14+). 
                 Checking version... package.json says "antd": "^5.23.0". Perfect. AntD has OTP.
               */}
               <Input.OTP length={6} />
          </div>
        </Form.Item>

        <Form.Item>
          <Button 
            type="primary" 
            htmlType="submit" 
            block 
            size="large"
            className="bg-[#14b8a6] hover:!bg-[#0d9488] font-bold h-12"
          >
            Submit
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default VerifyCodeForm;
