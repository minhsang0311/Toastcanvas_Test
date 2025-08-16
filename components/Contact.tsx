
"use client";

import { motion } from "framer-motion";
import Container from "./Container";
import AnimatedSection from "./AnimatedSection";

export default function Contact() {
  return (
    <AnimatedSection>
      <Container>
        <div id="contact" className="py-20">
          <motion.div
            className="text-center bg-indigo-50 p-10 rounded-lg shadow-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              <span className="text-indigo-600">Liên hệ</span> với chúng tôi
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Điền biểu mẫu dưới đây và chúng tôi sẽ liên hệ lại sớm nhất.
            </p>
            <form className="space-y-6">
              <motion.input
                type="text"
                placeholder="Tên của bạn"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                whileFocus={{ scale: 1.02 }}
              />
              <motion.input
                type="email"
                placeholder="Email của bạn"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                whileFocus={{ scale: 1.02 }}
              />
              <motion.textarea
                placeholder="Thông điệp của bạn"
                rows={5}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-y"
                whileFocus={{ scale: 1.02 }}
              />
              <motion.button
                type="submit"
                className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-full shadow hover:bg-indigo-700 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Gửi tin nhắn
              </motion.button>
            </form>
          </motion.div>
        </div>
      </Container>
    </AnimatedSection>
  );
}
