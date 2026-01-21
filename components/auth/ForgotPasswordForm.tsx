"use client";

import React from "react";
import { Form, Input, Button, message } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LeftOutlined } from "@ant-design/icons";
import { forgotPasswordSchema, ForgotPasswordInput } from "@/lib/validations";

const ForgotPasswordForm = () => {
  const router = useRouter();

  const onFinish = (values: ForgotPasswordInput) => {
    console.log("Forgot Password Email:", values);
    message.success("Code sent to your email");
    router.push("/verify-code");
  };

  const createValidator =
    (name: keyof ForgotPasswordInput) => async (_: any, value: any) => {
      try {
        await (
          forgotPasswordSchema.pick({ [name]: true } as any) as any
        ).parseAsync({ [name]: value });
        return Promise.resolve();
      } catch (err: any) {
        return Promise.reject(new Error(err.errors[0].message));
      }
    };

  return (
    <div className="w-full max-w-md p-8">
      <Link
        href="/login"
        className="flex items-center gap-1 text-gray-500 mb-8 hover:text-black"
      >
        <LeftOutlined /> Back to login
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-black">Forget your Password</h1>
        <p className="text-gray-500">
          An authentication code has been sent to your email.
        </p>
      </div>

      <Form
        layout="vertical"
        size="large"
        onFinish={onFinish}
        requiredMark={false}
      >
        <Form.Item
          label={<span className="font-bold">Email</span>}
          name="email"
          rules={[{ validator: createValidator("email") }]}
        >
          <Input placeholder="Enter your email" />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
            className="bg-[#23ACA5] hover:!bg-[#0d9488] font-bold h-12"
          >
            Submit
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default ForgotPasswordForm;
