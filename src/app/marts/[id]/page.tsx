'use client';

import { notFound } from 'next/navigation';
import Image from 'next/image';
import { marts, products as allProducts, comments } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Icons } from '@/components/icons';
import { AiChatForm } from '@/components/ai-chat-form';
import type { Product } from '@/lib/types';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { format, parseISO, isWithinInterval, startOfDay, endOfDay } from 'date-fns';
import { ko } from 'date-fns/locale';
import { useFavorites } from '@/hooks/use-favorites';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';

function getProductImage(product: Product) {
  const image = PlaceHolderImages.find((img) => img.id === product.image);
  return image ? image.imageUrl : 'https://picsum.photos/seed/default/200/200';
}

function getProductImageHint(product: Product) {
  const image = PlaceHolderImages.find((img) => img.id === product.image);
  return image ? image.imageHint : 'product';
}

function DayContentWithCount({ date, products }: { date: Date; products: Product[] }) {
    const day = date.getDate();
    const count = products.filter(p => {
        if (!p.startDate || !p.endDate) return false;
        const start = startOfDay(parseISO(p.startDate));
        const end = endOfDay(parseISO(p.endDate));
        return isWithinInterval(date, { start, end });
    }).length;

    return (
        <div className="relative w-full h-full flex flex-col items-center justify-center">
            <span>{day}</span>
            {count > 0 && (
                 <span className="absolute bottom-1 text-xs text-primary font-bold">●</span>
            )}
        </div>
    );
}


export default function MartPage({ params }: { params: { id: string } }) {
  const martId = params.id;
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const { isFavorite, toggleFavorite } = useFavorites();
  const { user } = useUser();

  const mart = marts.find((m) => m.id === martId);
  const martProducts = allProducts.filter((p) => p.martId === martId);
  const martComments = comments.filter((c) => c.martId === martId);

  if (!mart) {
    notFound();
  }

  const isCurrentMartFavorite = isFavorite(mart.id);

  const productsOnSelectedDate = useMemo(() => {
    if (!selectedDate) return [];
    return martProducts.filter(p => {
        if (!p.startDate || !p.endDate) return false;
        return isWithinInterval(selectedDate, { start: startOfDay(parseISO(p.startDate)), end: endOfDay(parseISO(p.endDate)) });
    });
  }, [selectedDate, martProducts]);

  const mapImage = PlaceHolderImages.find((img) => img.id === 'map-placeholder');
  
  const eventDates = useMemo(() => {
    const dates: Date[] = [];
    martProducts.forEach(p => {
        if (p.startDate && p.endDate) {
            let currentDate = startOfDay(parseISO(p.startDate));
            const stopDate = startOfDay(parseISO(p.endDate));
            while(currentDate <= stopDate) {
                dates.push(new Date(currentDate));
                currentDate.setDate(currentDate.getDate() + 1);
            }
        }
    });
    return dates;
  }, [martProducts]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="text-2xl font-headline flex items-center gap-3">
                {mart.name}
              </CardTitle>
              <CardDescription>오산시 착한 가격 마트</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Icons.MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                <span>{mart.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Icons.Phone className="h-5 w-5 text-muted-foreground" />
                <span>{mart.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Icons.Clock className="h-5 w-5 text-muted-foreground" />
                <span>{mart.hours}</span>
              </div>
              <Separator />
              {user && (
                <Button 
                  className="w-full"
                  variant={isCurrentMartFavorite ? 'default' : 'secondary'}
                  onClick={() => toggleFavorite(mart.id)}>
                  <Icons.Star className={cn("mr-2 h-4 w-4", isCurrentMartFavorite && "fill-amber-400 text-amber-500")} />
                  {isCurrentMartFavorite ? '즐겨찾기 완료' : '즐겨찾기 추가'}
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          {mapImage && (
            <div className="mb-8 rounded-lg overflow-hidden shadow-lg">
              <Image
                src={mapImage.imageUrl}
                alt="Map placeholder"
                width={800}
                height={400}
                className="w-full object-cover"
                data-ai-hint={mapImage.imageHint}
              />
            </div>
          )}

          <Tabs defaultValue="products" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-secondary">
              <TabsTrigger value="products"><Icons.AllProducts className="mr-2"/> 전체 할인 상품</TabsTrigger>
              <TabsTrigger value="calendar"><Icons.Calendar className="mr-2"/> 할인 캘린더</TabsTrigger>
              <TabsTrigger value="ai"><Icons.AskAI className="mr-2"/> AI에게 물어보기</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>전체 할인 상품 리스트</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {martProducts.length > 0 ? (
                    martProducts.map((product) => (
                      <div key={product.id} className="flex items-center gap-4">
                        <Image
                          src={getProductImage(product)}
                          alt={product.name}
                          width={80}
                          height={80}
                          className="rounded-md object-cover"
                          data-ai-hint={getProductImageHint(product)}
                        />
                        <div className="flex-grow">
                          <h4 className="font-semibold">{product.name}</h4>
                          <div className="flex items-baseline gap-2">
                            <span className="text-xl font-bold text-primary">
                              {product.salePrice.toLocaleString()}원
                            </span>
                            <span className="text-sm text-muted-foreground line-through">
                              {product.originalPrice.toLocaleString()}원
                            </span>
                          </div>
                           <p className="text-xs text-muted-foreground">
                            {product.startDate && product.endDate ? `${product.startDate.substring(5)} ~ ${product.endDate.substring(5)}` : '상시 할인'}
                          </p>
                        </div>
                        <Badge variant="destructive" className="text-lg">
                          {Math.round(
                            ((product.originalPrice - product.salePrice) /
                              product.originalPrice) *
                              100
                          )}
                          %
                        </Badge>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground text-center py-8">현재 할인중인 상품이 없습니다.</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="calendar" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>할인 행사 캘린더</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center p-4">
                   <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        locale={ko}
                        className="rounded-md border p-6 w-full"
                        classNames={{
                            head_cell: "text-muted-foreground rounded-md w-[54px] font-normal text-base",
                            cell: "h-[54px] w-[54px] text-center text-base p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                            day: "h-[54px] w-[54px] p-0 font-normal aria-selected:opacity-100 text-base",
                            day_today: "bg-transparent border border-primary rounded-md",
                        }}
                        modifiers={{
                            event: eventDates
                        }}
                        modifiersClassNames={{
                            event: "font-bold bg-primary/10",
                        }}
                        components={{
                            DayContent: (props) => <DayContentWithCount {...props} products={martProducts} />
                        }}
                    />
                </CardContent>
              </Card>
               <div className="mt-4">
                {selectedDate && productsOnSelectedDate.length > 0 ? (
                    <Card>
                        <CardHeader>
                             <CardTitle>{format(selectedDate, 'M월 d일')} 할인 상품</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           {productsOnSelectedDate.map((product) => (
                              <div key={product.id} className="flex items-center gap-4">
                                <Image
                                  src={getProductImage(product)}
                                  alt={product.name}
                                  width={60}
                                  height={60}
                                  className="rounded-md object-cover"
                                  data-ai-hint={getProductImageHint(product)}
                                />
                                <div className="flex-grow">
                                  <h4 className="font-semibold">{product.name}</h4>
                                  <div className="flex items-baseline gap-2">
                                    <span className="text-lg font-bold text-primary">
                                      {product.salePrice.toLocaleString()}원
                                    </span>
                                    <span className="text-sm text-muted-foreground line-through">
                                      {product.originalPrice.toLocaleString()}원
                                    </span>
                                  </div>
                                </div>
                                <Badge variant="destructive">
                                  {Math.round(
                                    ((product.originalPrice - product.salePrice) /
                                      product.originalPrice) *
                                      100
                                  )}
                                  %
                                </Badge>
                              </div>
                            ))}
                        </CardContent>
                    </Card>
                ) : selectedDate ? (
                    <div className="text-center text-muted-foreground mt-4 p-8 bg-muted/50 rounded-lg">
                        <p>{format(selectedDate, 'M월 d일')}에는 예정된 할인 상품이 없습니다.</p>
                    </div>
                ) : null }
              </div>
            </TabsContent>
            
            <TabsContent value="ai" className="mt-6">
              <AiChatForm predefinedQuestions={[`${mart.name}에서 이번 주에 꼭 사야할 건 뭐야?`, `여기서 제일 인기 많은 할인 상품 알려줘.`]}/>
            </TabsContent>
          </Tabs>

          <div className="mt-12">
             <Card>
                <CardHeader>
                    <CardTitle>댓글 ({martComments.length})</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {martComments.map(comment => (
                        <div key={comment.id} className="flex items-start gap-4">
                            <Avatar>
                                <AvatarFallback>{comment.isVendorReply ? mart.name.charAt(0) : comment.author.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-grow">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <p className="font-semibold">{comment.author}</p>
                                        {comment.isVendorReply && <Badge variant="secondary">사장님</Badge>}
                                    </div>
                                    <p className="text-xs text-muted-foreground">{new Date(comment.timestamp).toLocaleDateString('ko-KR')}</p>
                                </div>
                                <p className="text-sm mt-1">{comment.text}</p>
                                {!comment.isVendorReply && (
                                     <div className="flex items-center gap-4 mt-2">
                                        <Button variant="ghost" size="sm" className="flex items-center gap-1 text-muted-foreground">
                                            <Icons.Like className="h-4 w-4"/> {comment.likes}
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    <Separator/>
                     <div className="text-center text-muted-foreground p-4 bg-secondary rounded-md">
                        <p>댓글을 작성하려면 <Link href="/admin/login" className="text-primary underline font-semibold">로그인</Link>이 필요합니다.</p>
                     </div>
                </CardContent>
             </Card>
          </div>

        </div>
      </div>
    </div>
  );
}
