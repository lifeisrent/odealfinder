'use client';

import { useState } from 'react';
import Image from 'next/image';
import { aiFlyerParser, type AiFlyerParserOutput } from '@/ai/flows/ai-flyer-parser';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Wand2, FileImage, Trash2, CheckCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function FlyerUploadClient() {
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [parsedData, setParsedData] = useState<AiFlyerParserOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  const flyerPlaceholder = PlaceHolderImages.find(p => p.id === 'flyer-placeholder');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setParsedData(null);
      setError(null);
      setIsSaved(false);

      const reader = new FileReader();
      reader.onloadend = () => {
        setFilePreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleParse = async () => {
    if (!filePreview) {
      setError('먼저 파일을 선택해주세요.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setParsedData(null);
    setIsSaved(false);

    try {
      const result = await aiFlyerParser({ flyerDataUri: filePreview });
      setParsedData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'AI 분석 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleProductChange = (index: number, field: 'name' | 'price', value: string) => {
    if (!parsedData) return;
    const updatedProducts = [...parsedData.products];
    updatedProducts[index] = { ...updatedProducts[index], [field]: value };
    setParsedData({ products: updatedProducts });
  };
  
  const resetState = () => {
      setFile(null);
      setFilePreview(null);
      setParsedData(null);
      setError(null);
      setIsLoading(false);
      setIsSaved(false);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileImage /> 1. 전단지 선택
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Label htmlFor="flyer-upload" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            업로드할 전단지 파일을 선택하세요 (jpg, png)
          </Label>
          <Input id="flyer-upload" type="file" accept="image/jpeg, image/png" onChange={handleFileChange} />
          
          <div className="mt-4 border-2 border-dashed border-border rounded-lg p-4 h-96 flex items-center justify-center">
            {filePreview ? (
              <Image src={filePreview} alt="전단지 미리보기" width={400} height={550} className="max-h-full w-auto object-contain" />
            ) : flyerPlaceholder && (
              <Image src={flyerPlaceholder.imageUrl} alt="전단지 예시" width={400} height={550} className="max-h-full w-auto object-contain opacity-50" data-ai-hint={flyerPlaceholder.imageHint}/>
            )}
          </div>
          
          {file && (
             <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground truncate pr-4">{file.name}</p>
                 <Button variant="ghost" size="icon" onClick={resetState}><Trash2 className="h-4 w-4 text-destructive"/></Button>
            </div>
          )}

          <Button onClick={handleParse} disabled={!file || isLoading} className="w-full">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            AI 자동 인식 시작
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle /> 2. 결과 검수 및 저장
          </CardTitle>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive">
              <AlertTitle>오류</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {isLoading && (
            <div className="space-y-4">
              <p className="text-center text-muted-foreground">AI가 전단지를 분석하고 있습니다...</p>
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex gap-2">
                  <Input placeholder="상품명..." disabled className="flex-1"/>
                  <Input placeholder="가격..." disabled className="w-32"/>
                </div>
              ))}
            </div>
          )}

          {parsedData && (
            <div className="space-y-4">
                <p className="text-sm text-green-600 dark:text-green-400 font-medium">AI 분석 완료! {parsedData.products.length}개의 상품을 찾았습니다. 내용을 확인하고 저장하세요.</p>
              {parsedData.products.map((product, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    value={product.name}
                    onChange={(e) => handleProductChange(index, 'name', e.target.value)}
                    placeholder="상품명"
                    className="flex-1"
                  />
                  <Input
                    value={product.price}
                    onChange={(e) => handleProductChange(index, 'price', e.target.value)}
                    placeholder="가격"
                    className="w-32"
                  />
                </div>
              ))}
              <Button onClick={() => setIsSaved(true)} className="w-full">
                상품 정보 저장
              </Button>
            </div>
          )}

          {!isLoading && !parsedData && !error && (
            <div className="text-center text-muted-foreground h-full flex flex-col justify-center items-center">
                <Wand2 className="w-12 h-12 mb-4"/>
                <p>AI 자동 인식을 시작하면</p>
                <p>결과가 여기에 표시됩니다.</p>
            </div>
          )}

           {isSaved && (
             <Alert className="mt-4 border-green-500 text-green-700 dark:border-green-600 dark:text-green-400">
                <CheckCircle className="h-4 w-4 !text-green-600"/>
                <AlertTitle>저장 완료</AlertTitle>
                <AlertDescription>
                    상품 정보가 성공적으로 저장되었습니다.
                </AlertDescription>
            </Alert>
           )}

        </CardContent>
      </Card>
    </div>
  );
}
