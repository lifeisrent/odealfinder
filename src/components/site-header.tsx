'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';

export function SiteHeader() {
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();
  
  const isLoginPage = pathname === '/admin/login';
  
  // The user is logged in if they have a user object.
  const isLoggedIn = !isUserLoading && user;

  // Don't render header on login page, unless user is not loaded yet
  if (isLoginPage) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Icons.Logo className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block font-headline">
            O-Deal Finder
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link
            href="/"
            className={cn(
              'transition-colors hover:text-foreground/80',
              pathname === '/' ? 'text-foreground' : 'text-foreground/60'
            )}
          >
            홈
          </Link>
          <Link
            href="/mypage"
            className={cn(
              'transition-colors hover:text-foreground/80',
              pathname === '/mypage'
                ? 'text-foreground'
                : 'text-foreground/60'
            )}
          >
            마이페이지
          </Link>
          <Link
            href="/ai-insights"
            className={cn(
              'transition-colors hover:text-foreground/80',
              pathname?.startsWith('/ai-insights')
                ? 'text-foreground'
                : 'text-foreground/60'
            )}
          >
            AI 가격 분석
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-1">
            {isUserLoading ? (
              <div className="w-24 h-9" /> // Render an empty space while loading to prevent layout shift
            ) : isLoggedIn ? (
               <Button asChild>
                <Link href="/admin/dashboard">
                  <Icons.User className="mr-2 h-4 w-4" />
                  사장님 페이지
                </Link>
              </Button>
            ) : (
              <Button asChild variant="outline">
                <Link href="/admin/login">
                  <Icons.LogIn className="mr-2 h-4 w-4" />
                  로그인
                </Link>
              </Button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
