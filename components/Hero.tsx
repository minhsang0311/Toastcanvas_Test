
"use client";

import { motion } from "framer-motion";
import Container from "./Container";
import AnimatedSection from "./AnimatedSection";

export default function Hero() {
  return (
    <AnimatedSection>
      <Container>
        <div id="hero" className="flex flex-col-reverse lg:flex-row items-center gap-12 pt-28 pb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <h1 className="text-5xl font-extrabold leading-tight text-gray-900 mb-6">
              Giải pháp <span className="text-indigo-600">tối ưu</span> cho doanh nghiệp của bạn.
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Maxius.io cung cấp các công cụ mạnh mẽ để tăng cường hiệu suất và đạt được mục tiêu kinh doanh của bạn.
            </p>
            <a href="#features" className="inline-block bg-indigo-600 text-white font-bold py-3 px-8 rounded-full shadow hover:bg-indigo-700 transition">
              Bắt đầu miễn phí
            </a>
          </motion.div>

          <motion.img
            src="/hero-illustration.svg"
            alt="Hero Illustration"
            className="flex-1 w-full max-w-lg rounded-lg shadow-xl"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          />
        </div>
      </Container>
    </AnimatedSection>
  );
}
