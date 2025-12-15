//===== nextjs 路由用法1 page形式用法 当前路径即 http://localhost:3000/first/next  注意只能小写=======
"use client";
import Link from "next/link";

export default function Next() {

  return (
    <div>

      <Link href="/first"> Next</Link>
    </div>
  );
}
