"use client";

import React from "react";
import { Form, Input, Button, message } from "antd";
import { useRouter } from "next/navigation";
import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons";
import { setPasswordSchema, SetPasswordInput } from "@/lib/validations";

const SetPasswordForm = () => {
  const router = useRouter();

  const onFinish = (values: SetPasswordInput) => {
    console.log("New Password Set:", values.password);
    message.success("Password changed successfully");
    router.push("/");
  };

  const createValidator = (name: string) => async (_: any, value: any) => {
    return Promise.resolve();
  };

  // Alternative: Use manual validator for confirm password
  const validateConfirm = ({ getFieldValue }: any) => ({
    validator(_: any, value: any) {
      if (!value || getFieldValue("password") === value) {
        return Promise.resolve();
      }
      return Promise.reject(
        new Error("The two passwords that you entered do not match!"),
      );
    },
  });

  return (
    <div className="w-full max-w-md p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-black">Set a password</h1>
        <p className="text-gray-500">
          Your previous password has been reseted. Please set a new password for
          your account.
        </p>
      </div>

      <Form
        layout="vertical"
        size="large"
        onFinish={onFinish}
        requiredMark={false}
      >
        <Form.Item
          label={<span className="font-bold">Create Password</span>}
          name="password"
          rules={[{ required: true, message: "Please input your password!" }]}
        >
          <Input.Password
            iconRender={(visible) =>
              visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
            }
          />
        </Form.Item>

        <Form.Item
          label={<span className="font-bold">Re-enter password</span>}
          name="confirmPassword"
          dependencies={["password"]}
          hasFeedback
          rules={[
            { required: true, message: "Please confirm your password!" },
            validateConfirm,
          ]}
        >
          <Input.Password
            iconRender={(visible) =>
              visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
            }
          />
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

export default SetPasswordForm;
