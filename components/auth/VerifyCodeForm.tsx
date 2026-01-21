"use client";

import React from "react";
import { Form, Input, Button, message } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LeftOutlined } from "@ant-design/icons";
import { verifyCodeSchema, VerifyCodeInput } from "@/lib/validations";
import Heading from "@/components/typography/Heading";

const VerifyCodeForm = () => {
  const router = useRouter();

  const onFinish = (values: VerifyCodeInput) => {
    console.log("Verify Code:", values);
    message.success("Code verified");
    router.push("/set-password");
  };

  const createValidator =
    (name: keyof VerifyCodeInput) => async (_: any, value: any) => {
      console.log(`Validating ${name}:`, value, typeof value); // Debug log
      try {
        // Flatten standard string check
        await (
          verifyCodeSchema.pick({ [name]: true } as any) as any
        ).parseAsync({ [name]: value });
        return Promise.resolve();
      } catch (err: any) {
        console.error("Validation error:", err);
        const errorMessage = err?.errors?.[0]?.message || "Invalid input";
        return Promise.reject(new Error(errorMessage));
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
        <Heading level={1} className="text-3xl font-bold mb-2">
          Verify Code
        </Heading>
        <p className="text-gray-500">
          Please enter the 6-digit code sent to your email.
        </p>
      </div>

      <Form
        layout="vertical"
        size="large"
        onFinish={onFinish}
        requiredMark={false}
      >
        <Form.Item
          label={<span className="font-bold">Enter Code</span>}
          name="code"
          rules={[{ validator: createValidator("code") }]}
        >
          <Input.OTP length={6} size="large" style={{ width: "100%" }} />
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

export default VerifyCodeForm;
