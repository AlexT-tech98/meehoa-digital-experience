import { ModuleStub } from "@/components/admin/module-stub";

export default function UsersAdminPage() {
  return (
    <ModuleStub
      eyebrow="Quản trị"
      title="Người dùng"
      note="Xác thực dùng Supabase Auth. Bảng admin_users (role: owner / editor) đã có trong migration. Giao diện mời thành viên, phân quyền theo module sẽ triển khai ở v0.4."
    />
  );
}
