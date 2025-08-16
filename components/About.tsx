
"use client";

import { motion } from "framer-motion";
import Container from "./Container";
import AnimatedSection from "./AnimatedSection";
import Icon from "./Icon";

export default function About() {
  return (
    <AnimatedSection>
      <Container>
        <div id="about" className="py-20 text-center">
          <motion.h2
            className="text-4xl font-extrabold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Về <span className="text-indigo-600">chúng tôi</span>
          </motion.h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
            Maxius.io được thành lập với sứ mệnh giúp các doanh nghiệp phát triển mạnh mẽ trong kỷ nguyên số.
            Chúng tôi tin rằng công nghệ có thể biến đổi cách bạn làm việc và đạt được thành công.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              { name: "rocket", title: "Tầm nhìn", desc: "Trở thành đối tác công nghệ đáng tin cậy nhất cho mọi doanh nghiệp."},
              { name: "users", title: "Giá trị cốt lõi", desc: "Sự đổi mới, sự tận tâm và tập trung vào khách hàng."},
              { name: "settings", title: "Phương pháp", desc: "Tiếp cận linh hoạt, giải pháp tùy chỉnh và hỗ trợ liên tục."},
            ].map((item) => (
              <motion.div
                key={item.title}
                className="p-8 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Icon name={item.name} className="mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </AnimatedSection>
  );
}
