
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { marts } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

export default function DashboardPage() {
    const { toast } = useToast();
    
    // Always use the first mart from the dummy data for simplicity
    const currentMart = marts.find(m => m.name === '오산축산물도매센터');

    const [martName, setMartName] = useState(currentMart?.name || '');
    const [martAddress, setMartAddress] = useState(currentMart?.address || '');
    const [martPhone, setMartPhone] = useState(currentMart?.phone || '');
    const [martHours, setMartHours] = useState(currentMart?.hours || '');

    const handleUpdate = () => {
        // This is a demo function, so it just shows a toast.
        toast({
            title: '정보 업데이트 완료',
            description: `${martName}의 정보가 성공적으로 업데이트되었습니다. (데모)`,
        });
    };
    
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
                            <Label htmlFor="mart-phone" className="w-24 text-right">전화번호</Label>                            <Input id="mart-phone" value={martPhone} onChange={(e) => setMartPhone(e.target.value)} className="max-w-sm"/>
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
