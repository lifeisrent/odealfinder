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

function getProductImage(product: Product) {
  const image = PlaceHolderImages.find((img) => img.id === product.image);
  return image ? image.imageUrl : 'https://picsum.photos/seed/default/200/200';
}

function getProductImageHint(product: Product) {
    const image = PlaceHolderImages.find((img) => img.id === product.image);
    return image ? image.imageHint : "product";
}

export default function MartPage({ params }: { params: { id: string } }) {
  const mart = marts.find((m) => m.id === params.id);
  const martProducts = allProducts.filter((p) => p.martId === params.id);
  const martComments = comments.filter((c) => c.martId === params.id);
  
  if (!mart) {
    notFound();
  }

  const mapImage = PlaceHolderImages.find((img) => img.id === 'map-placeholder');
  const eventDates = mart.events.map(event => new Date(event.date));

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
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                <Icons.Favorite className="mr-2 h-4 w-4" />
                즐겨찾기 추가
              </Button>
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
                <CardContent className="flex justify-center">
                  <Calendar
                    mode="multiple"
                    selected={eventDates}
                    className="rounded-md border"
                    disabled={{ before: new Date() }}
                    modifiers={{
                        event: eventDates
                    }}
                    modifiersClassNames={{
                        event: "bg-primary text-primary-foreground",
                    }}
                  />
                </CardContent>
              </Card>
               <div className="mt-4 space-y-2 text-sm">
                {mart.events.map(event => (
                    <div key={event.date} className="flex items-center gap-2">
                        <span className="font-semibold p-1 bg-primary text-primary-foreground rounded-md text-xs">{new Date(event.date).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' })}</span>
                        <span>{event.title}</span>
                    </div>
                ))}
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
