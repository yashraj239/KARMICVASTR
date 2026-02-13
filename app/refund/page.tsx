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

export default function RefundPolicyPage() {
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
          Refund Policy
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
            At <span className="text-white">Karmic Vastr</span>, each product is
            carefully packed and quality-checked before dispatch. Please read
            this Refund Policy carefully before placing an order.
          </motion.p>

          {/* NO RETURNS */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              No Returns Policy
            </h2>
            <p>
              All sales are final. We do <strong>not</strong> accept returns once
              an order has been confirmed and shipped. This includes reasons
              such as size issues, color preference, or change of mind.
            </p>
          </motion.div>

          {/* REFUND ELIGIBILITY */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Refund Eligibility (Strict)
            </h2>
            <p>
              Refunds or replacements are considered{" "}
              <strong>only if the product is damaged during delivery</strong>.
              No other reason will be accepted under any circumstances.
            </p>
          </motion.div>

          {/* UNBOXING VIDEO */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Mandatory Unboxing Video
            </h2>
            <p className="mb-3">
              A <strong>clear, continuous unboxing video</strong> is{" "}
              <strong>mandatory</strong> for any refund or replacement request.
            </p>
            <p>
              The video must clearly show the package being opened from its
              sealed condition and must visibly capture the damaged product.
              Claims submitted without proper video proof will be{" "}
              <strong>strictly rejected</strong>.
            </p>
          </motion.div>

          {/* STEP BY STEP UNBOXING */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-4">
              Step-by-Step Unboxing Instructions (IMPORTANT)
            </h2>

            <ol className="space-y-4 list-decimal list-inside">
              <li>
                <strong>Start recording before touching the package.</strong>{" "}
                Ensure the courier package is clearly visible from all sides.
              </li>

              <li>
                <strong>
                  Do not pause, cut, or edit the video at any point.
                </strong>{" "}
                The video must be one continuous recording.
              </li>

              <li>
                <strong>
                  Show the shipping label clearly on camera.
                </strong>{" "}
                Customer name and order details should be readable.
              </li>

              <li>
                <strong>
                  Open the package fully on camera.
                </strong>{" "}
                Show the inner packaging clearly.
              </li>

              <li>
                <strong>
                  Remove the product slowly and clearly.
                </strong>{" "}
                Ensure the product is visible from all angles.
              </li>

              <li>
                <strong>
                  Clearly show the damage on the product.
                </strong>{" "}
                Tears, stains, printing defects, or breakage must be visible.
              </li>

              <li>
                <strong>
                  Do not stop recording until the product inspection is fully
                  complete.
                </strong>
              </li>
            </ol>

            <p className="mt-4">
              ❗ <strong>IMPORTANT:</strong> Any missing step, unclear footage,
              edited video, or late submission will result in{" "}
              <strong>automatic rejection</strong> of the claim.
            </p>
          </motion.div>

          {/* CLAIM TIME */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Claim Timeframe
            </h2>
            <p>
              All damage claims must be reported within{" "}
              <strong>4–5 days of delivery</strong>. Claims submitted after this
              period will not be accepted.
            </p>
          </motion.div>

          {/* REFUND PROCESS */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Refund Process
            </h2>
            <p>
              After verification of the unboxing video, Karmic Vastr will decide
              whether a refund or replacement is applicable. Refunds will be
              processed to the original payment method used at checkout.
            </p>
          </motion.div>

          {/* POLICY ABUSE */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Policy Abuse
            </h2>
            <p>
              Any attempt to submit false claims, reused videos, or manipulated
              evidence may result in permanent account suspension and rejection
              of future orders.
            </p>
          </motion.div>

          {/* UPDATES */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Policy Updates
            </h2>
            <p>
              Karmic Vastr reserves the right to update this Refund Policy at any
              time without prior notice. Updates are effective immediately upon
              posting.
            </p>
          </motion.div>

          {/* CONTACT */}
          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Contact Us
            </h2>
            <p>
              For refund-related queries, contact us at{" "}
              <span className="text-white">support@karmicvastr.com</span>.
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
