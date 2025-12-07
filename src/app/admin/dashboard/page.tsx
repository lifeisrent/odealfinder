'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { marts, adminAccounts } from '@/lib/data';
import type { Mart as MartType } from '@/lib/types';
import { useUser } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
    const { user, isUserLoading } = useUser();
    const { toast } = useToast();

    const [mart, setMart] = useState<MartType | null>(null);
    const [martName, setMartName] = useState('');
    const [martAddress, setMartAddress] = useState('');
    const [martPhone, setMartPhone] = useState('');
    const [martHours, setMartHours] = useState('');

    useEffect(() => {
        // Find the initial mart data for the default admin user for display purposes
        const initialAdmin = adminAccounts.find(acc => acc.email === 'hmook2@naver.com');
        if (initialAdmin) {
            const initialMart = marts.find(m => m.name === initialAdmin.martName);
            if (initialMart) {
                 setMart(initialMart);
                 setMartName(initialMart.name);
                 setMartAddress(initialMart.address);
                 setMartPhone(initialMart.phone);
                 setMartHours(initialMart.hours);
            }
        }
    }, []);
    
    useEffect(() => {
        if (user && user.email) {
            const adminAccount = adminAccounts.find(acc => acc.email === user.email);
            if (adminAccount) {
                const userMart = marts.find(m => m.name === adminAccount.martName);
                if (userMart) {
                    setMart(userMart);
                    setMartName(userMart.name);
                    setMartAddress(userMart.address);
                    setMartPhone(userMart.phone);
                    setMartHours(userMart.hours);
                }
            }
        }
    }, [user]);

    const handleUpdate = () => {
        console.log('Updated Mart Info:', { martName, martAddress, martPhone, martHours });
        toast({
            title: '정보 업데이트 완료',
            description: `${martName}의 정보가 성공적으로 업데이트되었습니다. (데모)`,
        });
    };
    
    if (isUserLoading || !mart) {
        return (
            <div className="p-4 md:p-8">
                 <h1 className="text-3xl font-bold mb-8 font-headline">대시보드</h1>
                <Card>
                    <CardHeader>
                        <CardTitle>마트 정보 관리</CardTitle>
                        <CardDescription>마트의 기본 정보를 수정할 수 있습니다.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center space-x-4">
                            <Label className="w-24 text-right">대표자 인증</Label>
                            <Skeleton className="h-6 w-24" />
                        </div>
                        <div className="flex items-center space-x-4">
                            <Label htmlFor="mart-name" className="w-24 text-right">마트 이름</Label>
                            <Skeleton className="h-10 w-full max-w-sm" />
                        </div>
                        <div className="flex items-center space-x-4">
                            <Label htmlFor="mart-address" className="w-24 text-right">주소</Label>
                            <Skeleton className="h-10 w-full max-w-sm" />
                        </div>
                         <div className="flex items-center space-x-4">
                            <Label htmlFor="mart-phone" className="w-24 text-right">전화번호</Label>
                            <Skeleton className="h-10 w-full max-w-sm" />
                        </div>
                        <div className="flex items-center space-x-4">
                            <Label htmlFor="mart-hours" className="w-24 text-right">영업시간</Label>
                            <Skeleton className="h-10 w-full max-w-sm" />
                        </div>
                         <div className="flex justify-end">
                            <Skeleton className="h-10 w-32" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-8 font-headline">대시보드</h1>
            
            <div className="grid gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>마트 정보 관리</CardTitle>
                        <CardDescription>마트의 기본 정보를 수정할 수 있습니다.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center space-x-4">
                            <Label className="w-24 text-right">대표자 인증</Label>
                            <Badge variant="default">인증 완료</Badge>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Label htmlFor="mart-name" className="w-24 text-right">마트 이름</Label>
                            <Input id="mart-name" value={martName} onChange={(e) => setMartName(e.target.value)} className="max-w-sm"/>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Label htmlFor="mart-address" className="w-24 text-right">주소</Label>
                            <Input id="mart-address" value={martAddress} onChange={(e) => setMartAddress(e.target.value)} className="max-w-sm"/>
                        </div>
                         <div className="flex items-center space-x-4">
                            <Label htmlFor="mart-phone" className="w-24 text-right">전화번호</Label>
                            <Input id="mart-phone" value={martPhone} onChange={(e) => setMartPhone(e.target.value)} className="max-w-sm"/>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Label htmlFor="mart-hours" className="w-24 text-right">영업시간</Label>
                            <Input id="mart-hours" value={martHours} onChange={(e) => setMartHours(e.target.value)} className="max-w-sm"/>
                        </div>
                        <div className="flex justify-end">
                            <Button onClick={handleUpdate}>정보 업데이트</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
