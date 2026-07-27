import { ModuleStub } from "@/components/admin/module-stub";

export default function SettingsAdminPage() {
  return (
    <ModuleStub
      eyebrow="Cấu hình"
      title="Cài đặt website"
      note="Số hotline, link Zalo, Messenger, Instagram hiện đang cấu hình qua biến môi trường (.env.example). Ở v0.3, các giá trị này sẽ chuyển vào bảng site_settings để chỉnh trực tiếp trong CMS, không cần deploy lại."
    />
  );
}
