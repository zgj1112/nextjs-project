//================Template用于封装页面的布局结构 Template不会缓存 layout会=================
"use client";
import { useState } from "react";
// import Link from "next/link";
export default function NextTemplate({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <div>NextTemplete</div>
      <div>{count}</div>
      <div
        onClick={() => {
          setCount(count + 1);
        }}
      >
        ++
      </div>
      <div>{children}</div>
      <div>NextTemplete</div>
    </div>
  );
}
