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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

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
        <Tabs defaultValue="user-login">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="user-login">일반 회원</TabsTrigger>
                <TabsTrigger value="admin-login">사장님</TabsTrigger>
            </TabsList>
            <TabsContent value="user-login">
                <Card>
                    <CardHeader className="text-center">
                        <CardTitle className="text-2xl">일반 회원 로그인</CardTitle>
                        <CardDescription>
                            SNS 계정으로 간편하게 로그인하세요.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button className="w-full" variant="outline">
                            <Icons.Google className="mr-2 h-4 w-4" />
                            Google로 로그인
                        </Button>
                        <Button className="w-full" variant="outline">
                             <Icons.Naver className="mr-2 h-4 w-4" />
                            네이버로 로그인
                        </Button>
                        <Button className="w-full" variant="outline" style={{ backgroundColor: '#FEE500', color: '#000000' }}>
                             <Icons.Kakao className="mr-2 h-4 w-4" />
                            카카오로 로그인
                        </Button>
                    </CardContent>
                    <CardFooter>
                         <p className="text-xs text-center text-muted-foreground w-full">
                            로그인은 개인정보처리방침 및 서비스 이용약관에 동의하는 것을 의미합니다.
                        </p>
                    </CardFooter>
                </Card>
            </TabsContent>
            <TabsContent value="admin-login">
                <Card>
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">사장님 로그인</CardTitle>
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
            </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
