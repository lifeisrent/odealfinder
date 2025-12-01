import { products } from '@/lib/data';
import type { Product } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

function getProductImage(product: Product) {
  const image = PlaceHolderImages.find((img) => img.id === product.image);
  return image ? image.imageUrl : 'https://picsum.photos/seed/default/200/200';
}

function getProductImageHint(product: Product) {
  const image = PlaceHolderImages.find((img) => img.id === product.image);
  return image ? image.imageHint : 'product';
}

export default function SearchPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const query = searchParams?.q ?? '';
  const searchResults = products.filter((p) =>
    p.name.toLowerCase().includes((query as string).toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold font-headline">
          &apos;{query}&apos; 검색 결과
        </h1>
        <p className="text-muted-foreground mt-1">
          {searchResults.length}개의 상품을 찾았습니다.
        </p>
      </header>
      
      <Card>
          <CardContent className="p-6">
             {searchResults.length > 0 ? (
                 <div className="space-y-6">
                    {searchResults.map((product, index) => (
                        <>
                        <div key={product.id} className="flex items-center gap-4">
                            <Image
                            src={getProductImage(product)}
                            alt={product.name}
                            width={100}
                            height={100}
                            className="rounded-md object-cover"
                            data-ai-hint={getProductImageHint(product)}
                            />
                            <div className="flex-grow">
                                <Link href={`/marts/${product.martId}`} className="hover:underline">
                                    <p className="text-sm text-muted-foreground">{product.martName}</p>
                                </Link>
                                <h3 className="font-semibold text-lg">{product.name}</h3>
                                <div className="flex items-baseline gap-2 mt-1">
                                    <span className="text-2xl font-bold text-primary">
                                    {product.salePrice.toLocaleString()}원
                                    </span>
                                    <span className="text-md text-muted-foreground line-through">
                                    {product.originalPrice.toLocaleString()}원
                                    </span>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                                <Badge variant="destructive" className="text-lg">
                                {Math.round(
                                    ((product.originalPrice - product.salePrice) /
                                    product.originalPrice) *
                                    100
                                )}
                                %
                                </Badge>
                                <p className="text-xs text-muted-foreground mt-1">
                                    {product.startDate && product.endDate ? `${product.startDate.substring(5)} ~ ${product.endDate.substring(5)}` : '상시 할인'}
                                </p>
                            </div>
                        </div>
                        {index < searchResults.length - 1 && <Separator />}
                        </>
                    ))}
                 </div>
              ) : (
                <p className="text-muted-foreground text-center py-16">
                  검색 결과가 없습니다.
                </p>
              )}
          </CardContent>
      </Card>

    </div>
  );
}
