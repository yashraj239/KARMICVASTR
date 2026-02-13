"use client"

import { motion } from "framer-motion"
import type { Variants } from "framer-motion"

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1], // ✅ TS-safe easeOut curve
    },
  },
}

export default function TermsPage() {
  return (
    <div className="min-h-screen px-6 py-32">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-4xl mx-auto"
      >
        {/* Title */}
        <motion.h1
          variants={item}
          className="text-4xl tracking-[0.35em] uppercase mb-6"
        >
          Terms & Conditions
        </motion.h1>

        {/* Underline */}
        <motion.div
          variants={item}
          className="w-24 h-[1px] bg-white mb-12"
        />

        {/* Content */}
        <motion.div
          variants={container}
          className="space-y-10 text-white/70 leading-relaxed text-sm"
        >
          <motion.p variants={item}>
            Welcome to <span className="text-white">Karmic Vastr</span>. By
            accessing, browsing, or purchasing from our website, you agree to
            comply with and be bound by these Terms & Conditions.
          </motion.p>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              General Information
            </h2>
            <p>
              Karmic Vastr is an online Gen-Z spiritual fashion brand. The
              business is currently unregistered, with registration in
              progress. These terms apply to all users of the website.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              User Accounts
            </h2>
            <p>
              Customers must create an account and provide complete, accurate
              information before placing an order. You are responsible for
              maintaining the confidentiality of your login credentials.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Orders & Payments
            </h2>
            <p>
              All orders are subject to acceptance and availability. Payments
              are processed online via Razorpay. We reserve the right to cancel
              any order due to stock issues, pricing errors, or suspected
              misuse.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Shipping
            </h2>
            <p>
              We currently ship only within India. Delivery timelines may vary
              due to courier delays or circumstances beyond our control.
            </p>
          </motion.div>

          {/* STRICT REFUND SECTION */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              No Returns & Strict Refund Policy
            </h2>
            <p className="mb-3">
              All sales are final. We do not offer returns or refunds once an
              order has been confirmed and shipped.
            </p>
            <p>
              Refunds or replacements will be considered <strong>only</strong>{" "}
              if the product is damaged during delivery and a{" "}
              <strong>
                clear unboxing video is recorded while opening the package
              </strong>
              . The video must visibly show the damage. Claims without video
              proof will be strictly rejected. All claims must be submitted
              within 4–5 days of delivery.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Intellectual Property
            </h2>
            <p>
              All designs, graphics, logos, images, and content on this website
              are the exclusive intellectual property of Karmic Vastr.
              Unauthorized copying, reproduction, or resale is strictly
              prohibited and may result in legal action.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Limitation of Liability
            </h2>
            <p>
              Karmic Vastr shall not be liable for any indirect, incidental, or
              consequential damages arising from the use of our website or
              products.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Governing Law
            </h2>
            <p>
              These Terms & Conditions are governed by the laws of India. Any
              disputes shall be subject to the exclusive jurisdiction of Indian
              courts.
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
