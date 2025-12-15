//================layout用于封装页面的布局结构 比如header footer=================

"use client";
import { useState } from "react";
// import Link from "next/link";

export default function NextLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <div>111</div>
      <div>{count}</div>
      <div
        onClick={() => {
          setCount(count + 1);
        }}
      >
        ++
      </div>
      <div>{children}</div>
      <div>222</div>
    </div>
  );
}
