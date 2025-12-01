import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Icons } from '@/components/icons';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="w-full max-w-md p-4">
        <div className="text-center mb-6">
            <Link href="/" className="inline-flex items-center gap-2">
                <Icons.Logo className="w-10 h-10 text-primary" />
                <span className="text-2xl font-bold font-headline">O-Deal Finder</span>
            </Link>
        </div>
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">업체 전용 로그인</CardTitle>
            <CardDescription>
              마트 사장님 전용 관리자 페이지입니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input
                id="email"
                type="email"
                placeholder="email@example.com"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">비밀번호</Label>
              <Input id="password" type="password" required />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" asChild>
                <Link href="/admin/dashboard">로그인</Link>
            </Button>
            <p className="text-xs text-center text-muted-foreground">
                계정이 없으신가요?{' '}
                <Link href="#" className="underline text-primary">
                    업체 등록하기
                </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
