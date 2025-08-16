
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-10">
      <Container>
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-2">Maxius.io</h3>
          <p className="text-gray-400 mb-4">Giải pháp phần mềm tối ưu cho doanh nghiệp của bạn.</p>
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Maxius.io. Đã đăng ký bản quyền.</p>
        </div>
      </Container>
    </footer>
  );
}
