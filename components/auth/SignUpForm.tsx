"use client";

import React, { useState } from "react";
import { Form, Input, Select, Button, Radio, Checkbox, message } from "antd";
import { LeftOutlined, ReadOutlined } from "@ant-design/icons";
import Link from "next/link";
import { signUpSchema, SignUpInput } from "@/lib/validations";

const { Option } = Select;

const SignUpForm = () => {
  const [role, setRole] = useState("student");

  const createValidator = (name: keyof SignUpInput) => {
    return async (_: any, value: any) => {
      try {
        await (signUpSchema.pick({ [name]: true } as any) as any).parseAsync({
          [name]: value,
        });
        return Promise.resolve();
      } catch (err: any) {
        return Promise.reject(new Error(err.errors[0].message));
      }
    };
  };

  const onFinish = (values: SignUpInput) => {
    console.log("Sign Up Form Values:", { ...values, role });
    message.success("Account created successfully (check console)");
  };

  return (
    <div className="bg-white p-8 md:p-12 rounded-xl shadow-lg w-full max-w-3xl border border-gray-100">
          <Link
        href="/"
        className="flex items-center gap-1 text-gray-500 mb-8 hover:text-black"
      >
        <LeftOutlined /> Back to Home
      </Link>
      <h1 className="text-3xl font-bold mb-8 text-black">Create an Account</h1>

      <Form
        layout="vertical"
        size="large"
        onFinish={onFinish}
        initialValues={{ role: "student" }}
        requiredMark={false}
      >
        {/* Campus Selection */}
        <Form.Item
          name="campus"
          className="mb-8"
          rules={[{ validator: createValidator("campus") }]}
        >
          <Select
            placeholder={
              <div className="flex items-center gap-2 text-gray-500">
                <ReadOutlined /> <span>Select Campus</span>
              </div>
            }
            className="h-12"
            suffixIcon={<span className="text-gray-400">▼</span>} // Custom arrow to match design
          >
            <Option value="american">American University</Option>
            <Option value="stanford">Stanford University</Option>
            <Option value="texas">University of Texas</Option>
          </Select>
        </Form.Item>

        {/* Role Selection */}
        <div className="mb-6">
          <label className="block text-xl font-semibold text-gray-800 mb-3">
            Are you student or parent ?
          </label>
          <Radio.Group
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="flex gap-1 bg-[#23ACA51A] p-1 rounded-md"
          >
            <Radio.Button
              value="student"
              className={`w-28 text-center rounded-md border-0 shadow-none before:!bg-transparent ${
                role === "student"
                  ? "!bg-white !text-gray-900 font-semibold shadow-sm"
                  : "!bg-transparent !text-gray-500"
              }`}
            >
              Student
            </Radio.Button>
            <Radio.Button
              value="parent"
              className={`w-28 text-center rounded-md border-0 shadow-none before:!bg-transparent ${
                role === "parent"
                  ? "!bg-white !text-gray-900 font-semibold shadow-sm"
                  : "!bg-transparent !text-gray-500"
              }`}
            >
              Parent
            </Radio.Button>
          </Radio.Group>
        </div>

        {/* Name Fields */}
        <div className="flex flex-col md:flex-row gap-4 mb-2">
          <Form.Item
            label={<span className="font-bold text-gray-800">Fast Name</span>}
            name="firstName"
            className="flex-1"
            rules={[{ validator: createValidator("firstName") }]}
          >
            <Input
              placeholder="Your Last name"
              className="bg-gray-50 h-11 border-gray-200"
            />
          </Form.Item>

          <Form.Item
            label={<span className="font-bold text-gray-800">Last Name</span>}
            name="lastName"
            className="flex-1"
            rules={[{ validator: createValidator("lastName") }]}
          >
            <Input
              placeholder="Your Last name"
              className="bg-gray-50 h-11 border-gray-200"
            />
          </Form.Item>
        </div>

        <Form.Item
          label={<span className="font-bold text-gray-800">Phone Number</span>}
          name="phone"
          rules={[{ validator: createValidator("phone") }]}
        >
          <Input
            placeholder="Enter Your phone number"
            className="bg-gray-50 h-11 border-gray-200"
          />
        </Form.Item>

        <Form.Item
          label={<span className="font-bold text-gray-800">Email Address</span>}
          name="email"
          rules={[{ validator: createValidator("email") }]}
        >
          <Input
            placeholder="Enter your email address"
            className="bg-gray-50 h-11 border-gray-200"
          />
        </Form.Item>

        <Form.Item
          label={<span className="font-bold text-gray-800">Password</span>}
          name="password"
          rules={[{ validator: createValidator("password") }]}
        >
          <Input.Password
            placeholder="Enter your password"
            className="bg-gray-50 h-11 border-gray-200"
          />
        </Form.Item>

        <Form.Item
          name="agreement"
          valuePropName="checked"
          rules={[{ validator: createValidator("agreement") }]}
        >
          <Checkbox className="text-gray-600">
            I agree to the storage scholars{" "}
            <Link href="/" className="text-[#23ACA5] font-bold hover:underline">
              terms & Conditions.
            </Link>
            <br />
            <span className="text-sm">
              I agree to receive follow-up marketing communications with
              additional information.
            </span>
          </Checkbox>
        </Form.Item>

        <Form.Item className="mt-8">
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            className="bg-[#23ACA5] hover:!bg-[#0d9488] px-8 h-12 font-bold rounded-md w-full"
          >
            Create Account
          </Button>
          <div className="text-center mt-4 text-gray-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-[#23ACA5] font-bold hover:underline"
            >
              Log in
            </Link>
          </div>
        </Form.Item>
      </Form>
    </div>
  );
};

export default SignUpForm;
