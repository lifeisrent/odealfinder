'use client';

import Link from 'next/link';
import { useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Icons } from '@/components/icons';
import { marts as allMarts } from '@/lib/data';
import type { Mart } from '@/lib/types';
import { useFavorites } from '@/hooks/use-favorites';
import { cn } from '@/lib/utils';
import { MapPin, Tag, Utensils } from 'lucide-react';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';

export default function MyPage() {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/admin/login');
    }
  }, [user, isUserLoading, router]);

  const favoritedMartsList = useMemo(() => {
    return allMarts
      .filter((mart) => isFavorite(mart.id))
      .map((mart) => ({ ...mart, isFavorite: true }));
  }, [isFavorite]);

  if (isUserLoading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  // A simple check to differentiate between a normal user and a mart owner
  // In a real app, this would be based on roles or custom claims
  const isMartOwner = user.email && user.email.includes('@example.com');

  if (isMartOwner) {
      // For mart owners, show the admin dashboard link.
      // Or you can redirect them directly: router.push('/admin/dashboard');
      return (
        <div className="container mx-auto px-4 py-8 text-center">
            <h1 className="text-2xl font-bold mb-4">사장님 페이지</h1>
            <p className="mb-8">사장님 관리자 페이지로 이동하여 마트를 관리하세요.</p>
            <Button asChild>
                <Link href="/admin/dashboard">관리자 대시보드로 이동</Link>
            </Button>
        </div>
      )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline text-primary">
          마이페이지
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          즐겨찾기 한 마트 목록입니다.
        </p>
      </header>

      <div>
        <h2 className="text-2xl font-bold mb-6 font-headline flex items-center">
          <Icons.Star className="mr-3 h-6 w-6 text-amber-500 fill-amber-400" />
          즐겨찾기 마트
        </h2>
        {favoritedMartsList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoritedMartsList.map((mart: Mart) => (
              <Card key={mart.id} className="group h-full transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 border-2 border-primary flex flex-col">
                 <div className="relative">
                  <Link href={`/marts/${mart.id}`} className="block">
                      <CardHeader>
                      <CardTitle className="flex items-center gap-2 font-headline">
                          <Utensils className="h-6 w-6 text-primary" />
                          {mart.name}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-1.5 pt-1">
                          <MapPin className="h-4 w-4" />
                          {mart.address}
                      </CardDescription>
                      </CardHeader>
                      <CardContent className="flex justify-between items-center text-sm">
                      <div className="text-muted-foreground">
                          거리: {mart.distance}km
                      </div>
                      <div className="flex items-center gap-2 font-semibold text-primary">
                          <Tag className="h-5 w-5" />
                          <span>오늘의 할인 {mart.deals}건</span>
                      </div>
                      </CardContent>
                  </Link>
                   <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 text-muted-foreground hover:text-amber-500"
                      onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleFavorite(mart.id);
                      }}
                      >
                      <Icons.Star className={cn("h-6 w-6", mart.isFavorite ? "fill-amber-400 text-amber-500" : "")} />
                  </Button>
                 </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-16 text-center">
              <p className="text-muted-foreground">
                아직 즐겨찾기 한 마트가 없습니다.
              </p>
              <Button asChild className="mt-4">
                <Link href="/">마트 둘러보기</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
