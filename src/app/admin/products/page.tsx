'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { products } from '@/lib/data';
import type { Product } from '@/lib/types';
import { Icons } from '@/components/icons';
import { Badge } from '@/components/ui/badge';

export default function ProductsPage() {
  const [productList, setProductList] = useState<Product[]>(products.filter(p => p.martId === 'm1'));
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setIsDialogOpen(true);
  };
  
  const handleAddNew = () => {
    setSelectedProduct(null);
    setIsDialogOpen(true);
  };

  const handleDelete = (productId: string) => {
    setProductList(productList.filter(p => p.id !== productId));
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const categoryValue = formData.get('category') as string;
    const validCategories: Product['category'][] = ['채소', '육류', '유제품', '과자'];

    // Ensure the category is a valid one before casting
    const category: Product['category'] = validCategories.includes(categoryValue as any) 
      ? categoryValue as Product['category'] 
      : '채소'; // Default to a valid category if something goes wrong

    const newProductData = {
        name: formData.get('name') as string,
        category: category,
        originalPrice: Number(formData.get('originalPrice')),
        salePrice: Number(formData.get('salePrice')),
        startDate: formData.get('startDate') as string,
        endDate: formData.get('endDate') as string,
    };
    
    if (selectedProduct) {
        // Update existing product
        setProductList(productList.map(p => p.id === selectedProduct.id ? {...p, ...newProductData} as Product : p));
    } else {
        // Add new product
        const newProduct: Product = {
            id: `p${productList.length + 10}`,
            martId: 'm1',
            martName: '오산축산물도매센터',
            stock: 100,
            image: 'product-dairy',
            ...newProductData,
        };
        setProductList([...productList, newProduct]);
    }
    
    setIsDialogOpen(false);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline">상품·할인 정보 관리</h1>
          <p className="text-muted-foreground">판매 상품 및 할인 정보를 관리합니다.</p>
        </div>
        <Button onClick={handleAddNew}>새 상품 추가</Button>
      </div>

      <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">카테고리</TableHead>
              <TableHead>상품명</TableHead>
              <TableHead>원래 가격</TableHead>
              <TableHead>할인 가격</TableHead>
              <TableHead>행사 기간</TableHead>
              <TableHead className="text-right">관리</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {productList.map((product) => (
              <TableRow key={product.id}>
                <TableCell><Badge variant="secondary">{product.category}</Badge></TableCell>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell>{product.originalPrice.toLocaleString()}원</TableCell>
                <TableCell className="text-primary font-semibold">{product.salePrice.toLocaleString()}원</TableCell>
                <TableCell>
                  {product.startDate && product.endDate
                    ? `${product.startDate} ~ ${product.endDate}`
                    : '상시'}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(product)}>
                    <Icons.Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(product.id)}>
                    <Icons.Delete className="h-4 w-4 text-destructive" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleSave}>
            <DialogHeader>
              <DialogTitle>{selectedProduct ? '상품 수정' : '새 상품 추가'}</DialogTitle>
              <DialogDescription>
                상품의 상세 정보를 입력해주세요.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">상품명</Label>
                <Input id="name" name="name" defaultValue={selectedProduct?.name} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">카테고리</Label>
                <Select name="category" defaultValue={selectedProduct?.category}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="카테고리 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="채소">채소</SelectItem>
                    <SelectItem value="육류">육류</SelectItem>
                    <SelectItem value="유제품">유제품</SelectItem>
                    <SelectItem value="과자">과자</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="originalPrice" className="text-right">원래 가격</Label>
                <Input id="originalPrice" name="originalPrice" type="number" defaultValue={selectedProduct?.originalPrice} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="salePrice" className="text-right">할인 가격</Label>
                <Input id="salePrice" name="salePrice" type="number" defaultValue={selectedProduct?.salePrice} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="startDate" className="text-right">시작일</Label>
                <Input id="startDate" name="startDate" type="date" defaultValue={selectedProduct?.startDate} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="endDate" className="text-right">종료일</Label>
                <Input id="endDate" name="endDate" type="date" defaultValue={selectedProduct?.endDate} className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">취소</Button>
              </DialogClose>
              <Button type="submit">저장</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
