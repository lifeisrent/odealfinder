'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Icons } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser, useAuth } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { signOut } from 'firebase/auth';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const auth = useAuth();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/admin/login');
    }
  }, [user, isUserLoading, router]);

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      router.push('/admin/login');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };
  
  // This is a simple way to detect the login page by checking the component's name.
  // This helps prevent a redirect loop on the login page itself.
  const isLoginPage = (children as any)?.type?.name === 'LoginPage';

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (isUserLoading || !user) {
    // Show a loading indicator while checking for user authentication
    return <div className="flex h-screen w-full items-center justify-center">Loading...</div>;
  }
  
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link href="/" className="flex items-center gap-2">
            <Icons.Logo className="w-8 h-8 text-primary" />
            <span className="text-lg font-bold font-headline">O-Deal Finder</span>
          </Link>
          <p className="text-sm text-muted-foreground -mt-1">사장님 관리</p>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="대시보드">
                <Link href="/admin/dashboard">
                  <Icons.Dashboard />
                  <span>대시보드</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="전단지 업로드">
                <Link href="/admin/flyer-upload">
                  <Icons.Upload />
                  <span>전단지 업로드</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="상품 관리">
                <Link href="/admin/products">
                  <Icons.ProductList />
                  <span>상품 관리</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="계정 관리">
                <Link href="/admin/accounts">
                  <Icons.Users />
                  <span>계정 관리</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="고객 의견">
                <Link href="#">
                  <Icons.Comments />
                  <span>고객 의견</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-4 border-t">
          <div className="flex items-center gap-3">
             <Avatar>
                <AvatarImage src={user.photoURL || "https://picsum.photos/seed/avatar/100/100"} data-ai-hint="person face" />
                <AvatarFallback>{user.email?.[0].toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-grow">
                <p className="font-semibold text-sm truncate">{user.email}</p>
                <p className="text-xs text-muted-foreground">사장님</p>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
                <Icons.Logout className="w-4 h-4"/>
            </Button>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="bg-muted/40">{children}</SidebarInset>
    </SidebarProvider>
  );
}
