import { AiChatForm } from '@/components/ai-chat-form';
import { Icons } from '@/components/icons';

export default function AiInsightsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline text-primary flex items-center justify-center gap-3">
          <Icons.Bot size={40} />
          AI 가격 분석
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          언제, 어디서, 무엇을 사야 가장 저렴할까요? AI에게 물어보세요!
        </p>
      </header>

      <div className="max-w-3xl mx-auto">
        <AiChatForm
          predefinedQuestions={[
            '계란 언제 사면 제일 싸?',
            '삼겹살 이번주 어디가 최저가야?',
            '내가 자주 사는 것들 전체 최저가 알려줘',
          ]}
        />
      </div>
    </div>
  );
}
