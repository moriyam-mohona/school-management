import React from 'react';
import { Spin } from 'antd';

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <Spin size="large" tip="Loading..." />
    </div>
  );
}
