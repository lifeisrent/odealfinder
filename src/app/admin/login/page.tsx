'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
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
import { useToast } from '@/hooks/use-toast';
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
import { useAuth } from '@/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [martName, setMartName] = useState('');

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) {
        toast({ variant: "destructive", title: "오류", description: "인증 서비스를 초기화할 수 없습니다." });
        return;
    }
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: '로그인 성공',
        description: `${userCredential.user.email}님, 환영합니다!`,
      });
      // Admin users are identified by a specific email in this example
      if (userCredential.user.email === 'hmook2@naver.com') {
        router.push('/admin/dashboard');
      } else {
        router.push('/mypage');
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: '로그인 실패',
        description: '아이디와 패스워드가 일치하지 않습니다.',
      });
      console.error(error);
    }
  };
  
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) {
        toast({ variant: "destructive", title: "오류", description: "인증 서비스를 초기화할 수 없습니다." });
        return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, newEmail, newPassword);
      // You might want to save martName to Firestore here.
      toast({
        title: '회원가입 성공',
        description: '로그인 페이지로 이동합니다. 로그인해주세요.',
      });
      setIsSignUpOpen(false);
      setNewEmail('');
      setNewPassword('');
      setMartName('');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: '회원가입 실패',
        description: error.message,
      });
      console.error(error);
    }
  };

  const handleGoogleLogin = async () => {
    if (!auth) {
        toast({ variant: "destructive", title: "오류", description: "인증 서비스를 초기화할 수 없습니다." });
        return;
    }
    const provider = new GoogleAuthProvider();
    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        toast({
            title: "로그인 성공",
            description: `${user.displayName}님, 환영합니다!`,
        });
        router.push('/');
    } catch (error: any) {
        toast({
            variant: "destructive",
            title: "Google 로그인 실패",
            description: "다시 시도해주세요.",
        });
        console.error("Google Sign-In Error: ", error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="w-full max-w-md p-4">
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2">
            <Icons.Logo className="w-10 h-10 text-primary" />
            <span className="text-2xl font-bold font-headline">O-Deal Finder</span>
          </Link>
        </div>
        <Tabs defaultValue="admin-login" className="w-full">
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
                <Button className="w-full" variant="outline" onClick={handleGoogleLogin}>
                  <Icons.Google className="mr-2 h-4 w-4" />
                  Google로 로그인
                </Button>
                <Button className="w-full" variant="outline">
                  <Icons.Naver className="mr-2 h-4 w-4" />
                  네이버로 로그인
                </Button>
                <Button
                  className="w-full"
                  variant="outline"
                  style={{ backgroundColor: '#FEE500', color: '#000000' }}
                >
                  <Icons.Kakao className="mr-2 h-4 w-4" />
                  카카오로 로그인
                </Button>
              </CardContent>
              <CardFooter>
                <p className="text-xs text-center text-muted-foreground w-full">
                  로그인은 개인정보처리방침 및 서비스 이용약관에 동의하는 것을
                  의미합니다.
                </p>
              </CardFooter>
            </Card>
          </TabsContent>
          <TabsContent value="admin-login">
            <Card>
              <form onSubmit={handleAdminLogin}>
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">비밀번호</Label>
                    <Input
                      id="password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                  <Button type="submit" className="w-full">
                    로그인
                  </Button>
                  <Dialog open={isSignUpOpen} onOpenChange={setIsSignUpOpen}>
                    <DialogTrigger asChild>
                      <Button variant="link" className="text-xs text-center text-muted-foreground">
                        계정이 없으신가요? 업체 등록하기
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <form onSubmit={handleSignUp}>
                        <DialogHeader>
                          <DialogTitle>사장님 회원가입</DialogTitle>
                          <DialogDescription>
                            마트 정보를 입력하여 계정을 생성하세요.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="martName" className="text-right">마트 이름</Label>
                            <Input id="martName" value={martName} onChange={(e) => setMartName(e.target.value)} className="col-span-3" required />
                          </div>
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="new-email" className="text-right">아이디 (이메일)</Label>
                            <Input id="new-email" type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} className="col-span-3" required />
                          </div>
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="new-password" className="text-right">비밀번호</Label>
                            <Input id="new-password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="col-span-3" required />
                          </div>
                        </div>
                        <DialogFooter>
                          <DialogClose asChild>
                            <Button type="button" variant="secondary">취소</Button>
                          </DialogClose>
                          <Button type="submit">회원가입</Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  </Dialog>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
