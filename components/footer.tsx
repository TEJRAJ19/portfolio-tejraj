export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-50 dark:bg-jungle-900 border-t border-slate-200 dark:border-jungle-800 py-8 mt-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-slate-600 dark:text-slate-400 text-sm">© {currentYear} TejRaj. All rights reserved.</div>
          <div className="text-slate-600 dark:text-slate-400 text-sm">Designed & Built with passion</div>
        </div>
      </div>
    </footer>
  )
}
