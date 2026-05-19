export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 px-6 py-16">
      <main className="flex max-w-xl flex-col items-center gap-8 text-center">
        <p className="text-sm font-medium tracking-wide text-slate-500">
          欢迎
        </p>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl">
          我的第一个全栈项目
        </h1>
        <p className="text-lg leading-relaxed text-slate-600">
          你好，我是一名产品经理，正在学习全栈开发。
          这是我用 Next.js 搭建的第一个小站点，期待一步步把它做得更完整。
        </p>
        <div className="mt-4 h-px w-16 bg-slate-300" />
        <p className="text-sm text-slate-400">
          本地开发中 · 修改 app/page.tsx 即可看到变化
        </p>
      </main>
    </div>
  );
}
