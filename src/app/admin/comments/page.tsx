
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { comments } from '@/lib/data';

export default function CommentsPage() {
  const martComments = comments;

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline">고객 의견</h1>
          <p className="text-muted-foreground">마트에 등록된 고객 댓글을 확인하고 답글을 달 수 있습니다.</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[150px]">작성자</TableHead>
                <TableHead>댓글 내용</TableHead>
                <TableHead className="w-[180px]">작성일</TableHead>
                <TableHead className="w-[120px] text-right">관리</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {martComments.map((comment) => (
                <TableRow key={comment.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                        <span>{comment.author}</span>
                        {comment.isVendorReply && <Badge variant="secondary">사장님</Badge>}
                    </div>
                    </TableCell>
                  <TableCell>{comment.text}</TableCell>
                  <TableCell>{new Date(comment.timestamp).toLocaleDateString('ko-KR')}</TableCell>
                  <TableCell className="text-right">
                    {/* Add reply/delete functionality here */}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
