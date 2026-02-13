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
      ease: [0.16, 1, 0.3, 1], // premium ease-out
    },
  },
}

export default function PrivacyPolicyPage() {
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
          Privacy Policy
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
            At <span className="text-white">Karmic Vastr</span>, your privacy is
            deeply respected. This Privacy Policy explains how we collect, use,
            store, and protect your personal information when you use our
            website and services.
          </motion.p>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Information We Collect
            </h2>
            <p>
              We may collect personal details such as your name, email address,
              phone number, shipping and billing address, order history, and
              account credentials. Basic technical information like IP address
              and device data may also be collected for security purposes.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              How We Collect Information
            </h2>
            <p>
              Information is collected when you create an account, place an
              order, contact customer support, or subscribe to communications.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Purpose of Data Collection
            </h2>
            <p>
              Your data is used to process orders, manage accounts, send order
              confirmations and updates, improve website security, and comply
              with legal obligations.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Authentication
            </h2>
            <p>
              Users currently log in using email and password. In the future, we
              may introduce OTP-based login or social authentication options.
              All authentication data is handled securely.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Emails & Communications
            </h2>
            <p>
              We send transactional emails such as order confirmations and
              shipping updates. Promotional communications may also be sent,
              which you can opt out of at any time.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Cookies
            </h2>
            <p>
              We use only essential cookies required for login sessions,
              security, and core website functionality. We do not use tracking
              or advertising cookies at this time.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Third-Party Services
            </h2>
            <p>
              We may share limited necessary data with trusted third-party
              providers such as payment gateways, shipping partners, and email
              services. These parties are obligated to protect your data.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Data Security
            </h2>
            <p>
              We implement reasonable technical and organizational measures to
              safeguard your information, including encrypted credentials and
              restricted access. However, no online system is completely
              secure.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Your Rights
            </h2>
            <p>
              You may access, update, or correct your personal information
              through your account. You may also request account deletion,
              subject to legal and regulatory requirements.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Children’s Privacy
            </h2>
            <p>
              Karmic Vastr does not knowingly collect personal data from minors.
              If such data is identified, it will be promptly removed.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Policy Updates
            </h2>
            <p>
              This Privacy Policy may be updated periodically. Continued use of
              the website indicates acceptance of the updated policy.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Governing Law
            </h2>
            <p>
              This Privacy Policy is governed by the laws of India, including
              applicable data protection regulations.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h2 className="text-white uppercase tracking-widest mb-3">
              Contact Us
            </h2>
            <p>
              For questions regarding this Privacy Policy or your personal
              data, contact us at{" "}
              <span className="text-white">support@karmicvastr.com</span>.
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
