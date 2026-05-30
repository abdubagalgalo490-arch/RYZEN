import React from 'react';
export function Footer() {
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return (
    <footer className="border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-center justify-between mb-16">
          <span className="text-2xl font-serif italic font-medium text-stone-900 dark:text-stone-50">
            AC
          </span>
          <a
            href="#hero"
            onClick={scrollToTop}
            className="font-sans text-sm text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-50 transition-colors">
            
            Back to top ↑
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-sans text-sm text-stone-500 dark:text-stone-500">
          <p>© {new Date().getFullYear()} Alex Chen.</p>
          <p>Designed & built with care.</p>
        </div>
      </div>
    </footer>);

}