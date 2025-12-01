import { FlyerUploadClient } from "./flyer-upload-client";

export default function FlyerUploadPage() {
    return (
        <div className="p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-2 font-headline">전단지 업로드</h1>
            <p className="text-muted-foreground mb-8">이미지 파일을 업로드하여 상품 정보를 자동으로 추출하세요.</p>
            <FlyerUploadClient />
        </div>
    );
}
