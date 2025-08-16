
"use client";

import { motion } from "framer-motion";
import Container from "./Container";
import AnimatedSection from "./AnimatedSection";
import FeatureCard from "./FeatureCard";

export default function Features() {
  const items = [
    { iconName: "rocket", title: "Quản lý dự án", description: "Tổ chức dự án, theo dõi tiến độ và cộng tác hiệu quả." },
    { iconName: "users", title: "Phân tích dữ liệu", description: "Biến dữ liệu thô thành insight có thể hành động." },
    { iconName: "settings", title: "Tự động hóa", description: "Tự động hóa tác vụ lặp lại để tăng năng suất." },
    { iconName: "mail", title: "Tích hợp liền mạch", description: "Kết nối với các công cụ yêu thích của bạn dễ dàng." },
    { iconName: "rocket", title: "Báo cáo tùy chỉnh", description: "Tạo báo cáo cá nhân hóa theo nhu cầu." },
    { iconName: "users", title: "Hỗ trợ 24/7", description: "Đội ngũ chuyên gia luôn sẵn sàng hỗ trợ." },
  ];

  return (
    <AnimatedSection>
      <Container>
        <div id="features" className="py-20 text-center">
          <motion.h2
            className="text-4xl font-extrabold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Các <span className="text-indigo-600">Tính năng</span> nổi bật
          </motion.h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
            Bộ công cụ toàn diện để đơn giản hóa hoạt động, thúc đẩy cộng tác và tối ưu quy trình.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}
