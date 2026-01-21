"use client";

import React from "react";
import { Form, Input, Button, Checkbox, message } from "antd";
import Link from "next/link";
import { ZodError } from "zod";
import { EyeInvisibleOutlined, EyeTwoTone, LeftOutlined } from "@ant-design/icons";
import { loginSchema, LoginInput } from "@/lib/validations";

const LoginForm = () => {
  const [form] = Form.useForm();

  const onFinish = (values: LoginInput) => {
    try {
      // Validate with Zod
      loginSchema.parse(values);

      console.log("Login Values:", values);
      message.success("Login Successful (check console)");
      // NextJS router would go here normally
    } catch (err) {
      if (err instanceof ZodError) {
        (err as any).errors.forEach((e: any) => {
          message.error(e.message);
        });
      }
    }
  };

  // Custom validator for AntD to use Zod schema per field
  const createValidator = (name: keyof LoginInput) => {
    return async (_: any, value: any) => {
      try {
        // Pick strictly the field we want to validate to avoid full schema failure on partial input
        await (loginSchema.pick({ [name]: true } as any) as any).parseAsync({
          [name]: value,
        });
        return Promise.resolve();
      } catch (err: any) {
        return Promise.reject(new Error(err.errors[0].message));
      }
    };
  };

  return (
    <div className="w-full max-w-md p-8">
      <div className="mb-8">
                      <Link
        href="/"
        className="flex items-center gap-1 text-gray-500 mb-8 hover:text-black"
      >
        <LeftOutlined /> Back to Home
      </Link>
        <h1 className="text-3xl font-bold mb-2 text-black">Welcome back</h1>
        <p className="text-gray-500!">
          Welcome back! Please enter your details.
        </p>
      </div>

      <Form
        form={form}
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
          <Input placeholder="Enter your email" className="h-12!" />
        </Form.Item>

        <Form.Item
          label={<span className="font-bold">Password</span>}
          name="password"
          rules={[{ validator: createValidator("password") }]}
        >
          <Input.Password
            placeholder="Enter your Password"
            iconRender={(visible) =>
              visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
            }
             className="h-12!"
          />
        </Form.Item>

        <div className="flex justify-between items-center mb-6">
          <Form.Item name="remember" valuePropName="checked" noStyle>
            <Checkbox>Remember me</Checkbox>
          </Form.Item>
          <Link href="/forgot-password">
            <span className="text-red-500 font-bold cursor-pointer hover:underline">
              Forgot password
            </span>
          </Link>
        </div>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
            className="bg-[#23ACA5] hover:!bg-[#0d9488] font-bold h-12"
          >
            Log In
          </Button>
        </Form.Item>

        <div className="text-center text-sm text-gray-500">
          Don&apos;t have an account?{" "}
          <Link
            href="/sign-up"
            className="text-[#23ACA5] font-bold hover:underline"
          >
            Register
          </Link>
        </div>
      </Form>
    </div>
  );
};

export default LoginForm;
