'use client';

import { useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { marts as initialMarts } from '@/lib/data';
import type { Mart } from '@/lib/types';
import { Utensils, MapPin, Tag, Search } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Icons } from '@/components/icons';
import { useFavorites } from '@/hooks/use-favorites';
import { useUser } from '@/firebase';

export default function HomePage() {
  const { toggleFavorite, isFavorite } = useFavorites();
  const { user } = useUser();

  const martsWithFavorite = useMemo(() => {
    return initialMarts.map((mart) => ({
      ...mart,
      isFavorite: isFavorite(mart.id),
    }));
  }, [isFavorite]);

  const sortedMarts = useMemo(() => {
    return [...martsWithFavorite].sort((a, b) => {
      if (a.isFavorite && !b.isFavorite) return -1;
      if (!a.isFavorite && b.isFavorite) return 1;
      return 0;
    });
  }, [martsWithFavorite]);


  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline text-primary">
          O-Deal Finder
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          오산시 모든 마트의 할인 정보를 한눈에!
        </p>
      </header>

      <div className="mb-12 max-w-2xl mx-auto">
        <form action="/search" method="GET">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              name="query"
              defaultValue="삼겹살"
              placeholder="상품을 검색해 최저가를 찾아보세요 (예: 삼겹살)"
              className="w-full pl-10 h-12 text-base"
            />
            <Button
              type="submit"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-10"
            >
              검색
            </Button>
          </div>
        </form>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6 font-headline">
          📍 오산시 마트 리스트
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedMarts.map((mart: Mart) => (
            <Card key={mart.id} className={cn("group h-full transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 border-2 flex flex-col", mart.isFavorite ? 'border-primary' : 'border-transparent')}>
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
                {user && (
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
                      <Icons.Star className={cn("h-6 w-6", mart.isFavorite && "fill-amber-400 text-amber-500")} />
                  </Button>
                )}
               </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
