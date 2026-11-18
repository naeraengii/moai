import { EmptyState } from "@/features/lecture/components/EmptyState";

export default function NotFound() {
  return <EmptyState showDashboardLink sticker="no-position" title="페이지를 찾을 수 없습니다." description="주소를 다시 확인하거나 전체 강의에서 찾아보세요." />;
}
