
import { SearchClient } from './search-client';

export default function SearchPage({
  searchParams,
}: {
  searchParams?: {
    query?: string;
  };
}) {
  const query = searchParams?.query || '';

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-4">
        <h1 className="text-3xl font-bold font-headline">
          &apos;{query}&apos; 검색 결과
        </h1>
      </header>
      <SearchClient query={query} />
    </div>
  );
}
