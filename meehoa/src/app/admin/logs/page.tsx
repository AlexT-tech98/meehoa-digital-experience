import { ModuleStub } from "@/components/admin/module-stub";

export default function LogsAdminPage() {
  return (
    <ModuleStub
      eyebrow="Nhật ký"
      title="Activity Logs"
      note="Bảng activity_logs (actor, action, entity, diff, created_at) đã có trong migration, ghi lại mọi thay đổi sản phẩm/danh mục qua trigger. Giao diện xem/lọc nhật ký sẽ triển khai ở v0.4 cùng module Người dùng."
    />
  );
}
