import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '我的博客',
  description: '记录生活与技术',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-3xl mx-auto px-4 py-6">
            <nav className="flex items-center justify-between">
              <a href="/" className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
                我的博客
              </a>
              <div className="flex gap-6">
                <a href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                  首页
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 transition-colors">
                  GitHub
                </a>
              </div>
            </nav>
          </div>
        </header>
        <main className="max-w-3xl mx-auto px-4 py-12">
          {children}
        </main>
        <footer className="border-t bg-white mt-auto">
          <div className="max-w-3xl mx-auto px-4 py-8 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} 我的博客. Built with Next.js.
          </div>
        </footer>
      </body>
    </html>
  )
}
