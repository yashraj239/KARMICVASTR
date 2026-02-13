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
      ease: [0.16, 1, 0.3, 1],
    },
  },
}

export default function ShippingPolicyPage() {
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
          Shipping Policy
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
          {/* INTRO */}
          <motion.p variants={item}>
            This Shipping Policy explains how orders placed on{" "}
            <span className="text-white">Karmic Vastr</span> are processed,
            shipped, and delivered. By placing an order, you agree to the terms
            outlined below.
          </motion.p>

          {/* SHIPPING LOCATIONS */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Shipping Locations
            </h2>
            <p>
              We currently ship across India. International shipping is not
              available at this time.
            </p>
          </motion.div>

          {/* PROCESSING TIME */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Order Processing Time
            </h2>
            <p>
              Orders are processed within <strong>1–3 business days</strong>{" "}
              after payment confirmation. Orders placed on weekends or public
              holidays will be processed on the next working day.
            </p>
          </motion.div>

          {/* DELIVERY TIME */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Estimated Delivery Time
            </h2>
            <p className="mb-2">
              Once shipped, delivery typically takes:
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li>Metro cities: <strong>3–5 business days</strong></li>
              <li>Other regions: <strong>5–8 business days</strong></li>
              <li>Remote areas: <strong>7–10 business days</strong></li>
            </ul>
            <p className="mt-2">
              Delivery timelines are estimates and may vary due to courier,
              weather, or regional conditions.
            </p>
          </motion.div>

          {/* SHIPPING CHARGES */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Shipping Charges
            </h2>
            <p>
              Shipping charges (if applicable) will be clearly displayed at
              checkout before payment. Any promotional free-shipping offers are
              subject to change without prior notice.
            </p>
          </motion.div>

          {/* TRACKING */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Order Tracking
            </h2>
            <p>
              Once your order is shipped, tracking details will be shared via
              email or SMS. Customers are responsible for tracking their
              shipments using the provided information.
            </p>
          </motion.div>

          {/* DELIVERY RESPONSIBILITY */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Delivery Responsibility
            </h2>
            <p>
              Please ensure that the shipping address and contact details are
              accurate at the time of placing the order. Karmic Vastr is not
              responsible for delays or non-delivery caused by incorrect or
              incomplete address information.
            </p>
          </motion.div>

          {/* FAILED DELIVERY */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Failed or Delayed Delivery
            </h2>
            <p>
              If a delivery attempt fails due to customer unavailability,
              refusal, or incorrect address, re-shipping charges may apply.
              Refunds will not be provided for such cases.
            </p>
          </motion.div>

          {/* DAMAGED PACKAGES */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Damaged Packages During Transit
            </h2>
            <p>
              If the outer package appears torn, opened, or damaged at the time
              of delivery, customers must follow the mandatory unboxing video
              instructions outlined in our Refund Policy to be eligible for any
              claim.
            </p>
          </motion.div>

          {/* FORCE MAJEURE */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Force Majeure
            </h2>
            <p>
              Karmic Vastr is not liable for shipping delays caused by events
              beyond our control, including but not limited to natural
              disasters, strikes, courier disruptions, or government
              restrictions.
            </p>
          </motion.div>

          {/* POLICY UPDATES */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Policy Updates
            </h2>
            <p>
              We reserve the right to modify this Shipping Policy at any time.
              Changes will be effective immediately upon being posted on this
              page.
            </p>
          </motion.div>

          {/* CONTACT */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Contact Us
            </h2>
            <p>
              For shipping-related queries, reach us at{" "}
              <span className="text-white">support@karmicvastr.com</span>.
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
