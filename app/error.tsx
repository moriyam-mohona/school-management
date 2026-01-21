'use client';

import React from 'react';
import { Result, Button } from 'antd';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Result
        status="500"
        title="500"
        subTitle="Sorry, something went wrong."
        extra={
          <Button type="primary" onClick={reset}>
            Try again
          </Button>
        }
      >
          <div className="desc">
            <p className="site-description-item-profile-p" style={{ marginBottom: 24 }}>
                <b>Error Details:</b> {error.message}
            </p>
        </div>
      </Result>
    </div>
  );
}
