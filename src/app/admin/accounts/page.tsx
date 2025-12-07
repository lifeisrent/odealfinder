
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
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { adminAccounts as initialAdminAccounts } from '@/lib/data';
import type { AdminAccount } from '@/lib/types';
import { Icons } from '@/components/icons';

export default function AccountsPage() {
  const [accountList, setAccountList] = useState<AdminAccount[]>(initialAdminAccounts);
  const [selectedAccount, setSelectedAccount] = useState<AdminAccount | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleEdit = (account: AdminAccount) => {
    setSelectedAccount(account);
    setIsDialogOpen(true);
  };
  
  const handleAddNew = () => {
    setSelectedAccount(null);
    setIsDialogOpen(true);
  };

  const handleDelete = (accountId: string) => {
    setAccountList(accountList.filter(a => a.id !== accountId));
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newAccountData = {
        martName: formData.get('martName') as string,
        email: formData.get('email') as string,
        password: formData.get('password') as string,
    };
    
    if (selectedAccount) {
        // Update existing account
        setAccountList(accountList.map(a => a.id === selectedAccount.id ? {...a, ...newAccountData} : a));
    } else {
        // Add new account
        const newAccount: AdminAccount = {
            id: `admin${accountList.length + 10}`,
            ...newAccountData,
        };
        setAccountList([...accountList, newAccount]);
    }
    
    setIsDialogOpen(false);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline">사장님 계정 관리</h1>
          <p className="text-muted-foreground">마트 사장님 계정을 관리합니다.</p>
        </div>
        <Button onClick={handleAddNew}>새 계정 추가</Button>
      </div>

      <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>마트 이름</TableHead>
              <TableHead>아이디 (이메일)</TableHead>
              <TableHead>비밀번호</TableHead>
              <TableHead className="text-right">관리</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {accountList.map((account) => (
              <TableRow key={account.id}>
                <TableCell className="font-medium">{account.martName}</TableCell>
                <TableCell>{account.email}</TableCell>
                <TableCell>
                    <span className="font-mono">{account.password?.replace(/./g, '*')}</span>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(account)}>
                    <Icons.Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(account.id)}>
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
              <DialogTitle>{selectedAccount ? '계정 수정' : '새 계정 추가'}</DialogTitle>
              <DialogDescription>
                계정 정보를 입력해주세요.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="martName" className="text-right">마트 이름</Label>
                <Input id="martName" name="martName" defaultValue={selectedAccount?.martName} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">아이디</Label>
                <Input id="email" name="email" type="email" defaultValue={selectedAccount?.email} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="password" className="text-right">비밀번호</Label>
                <Input id="password" name="password" type="text" defaultValue={selectedAccount?.password} className="col-span-3" required />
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
