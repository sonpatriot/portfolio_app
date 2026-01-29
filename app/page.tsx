export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm">
        <h1 className="text-4xl font-bold text-center mb-8">
          포트폴리오 앱에 오신 것을 환영합니다!
        </h1>
        <div className="text-center">
          <p className="text-lg mb-4 text-yellow-400">
            Next.js, TypeScript, Tailwind CSS로 구축된 포트폴리오 웹사이트입니다.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            <div className="bg-white/10 backdrop-blur-sm border border-gray-300 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-2">🚀 Next.js 15</h2>
              <p className="text-gray-600">최신 React 프레임워크</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-gray-300 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-2">⚡ TypeScript</h2>
              <p className="text-gray-600">타입 안정성 확보</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-gray-300 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-2">🎨 Tailwind CSS</h2>
              <p className="text-gray-600">유틸리티 우선 CSS</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}