"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  School,
  GraduationCap,
  Calendar,
  Heart,
  HandHeart,
} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

export function VisitorJourneyTabs() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
            Choose your path
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-navy leading-tight">
            What brings you here?
          </h2>
        </div>
        <p className="text-sm text-muted max-w-sm">
          Five direct ways to connect with SUKRUPA USA — all in one view.
        </p>
      </div>

      {/* Modern 2 + 3 Bento Grid — All paths immediately visible, zero hidden tabs */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        {/* 1. School or partner (3 cols, rich dark photo feature) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0, ease: EASE }}
          className="md:col-span-3"
        >
          <Link
            href="/buddies-beyond-borders"
            className="group relative flex flex-col justify-between min-h-[260px] h-full rounded-[28px] overflow-hidden bg-navy text-white p-6 sm:p-7 shadow-[0_14px_38px_rgba(7,38,61,0.12)] hover:-translate-y-1 transition-all duration-300"
          >
            <img
              src="/images/classroom-writing.jpg"
              alt="Bring a global program to your school"
              className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041828]/95 via-[#07263D]/70 to-[#07263D]/40" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sun-yellow text-navy text-xs font-bold px-3.5 py-1">
                <School className="w-3.5 h-3.5" />
                School or partner
              </span>
              <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-sun-yellow group-hover:text-navy transition-all group-hover:rotate-6">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>

            <div className="relative z-10 space-y-1.5 pt-10">
              <h3 className="font-display text-2xl sm:text-[26px] font-bold leading-tight">
                Bring a global program to your school
              </h3>
              <p className="text-sm text-sky-mist/85 max-w-md leading-relaxed">
                Explore Buddies Beyond Borders, check age groups, and launch a school chapter.
              </p>
            </div>
          </Link>
        </motion.div>

        {/* 2. Student or educator (3 cols, crisp sky-mist feature with inset photo) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="md:col-span-3"
        >
          <Link
            href="/programs"
            className="group relative grid grid-cols-12 min-h-[260px] h-full rounded-[28px] overflow-hidden bg-sky-mist border border-brand-blue/20 p-2.5 gap-3 hover:border-brand-blue/45 hover:shadow-[0_14px_38px_rgba(7,38,61,0.09)] hover:-translate-y-1 transition-all duration-300"
          >
            <div className="col-span-7 p-4 sm:p-5 flex flex-col justify-between">
              <span className="self-start inline-flex items-center gap-1.5 rounded-full bg-white text-brand-blue text-xs font-bold px-3 py-1 shadow-sm">
                <GraduationCap className="w-3.5 h-3.5" />
                Student or educator
              </span>
              <div className="space-y-1.5 pt-6">
                <h3 className="font-display text-2xl font-bold text-navy leading-tight group-hover:text-brand-blue transition-colors">
                  Find something to learn, lead or teach
                </h3>
                <p className="text-xs sm:text-sm text-navy/75 leading-relaxed">
                  Browse seven programs and discover live sessions to join.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy pt-3">
                Browse programs
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
            <div className="col-span-5 relative rounded-[22px] overflow-hidden bg-navy min-h-[180px]">
              <img
                src="/images/students-group-activity.jpg"
                alt="Students collaborating in a group activity"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          </Link>
        </motion.div>

        {/* 3. Event guest (2 cols, clean white card) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
          className="md:col-span-2"
        >
          <Link
            href="/events"
            className="group flex flex-col justify-between h-full rounded-[26px] bg-white border border-line p-5 hover:border-brand-blue/40 hover:shadow-[0_14px_34px_rgba(7,38,61,0.08)] hover:-translate-y-1 transition-all duration-300 gap-5"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-sky-mist text-brand-blue flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </span>
              <span className="w-8 h-8 rounded-full bg-cloud group-hover:bg-navy group-hover:text-sun-yellow text-navy flex items-center justify-center transition-all">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                Event guest
              </p>
              <h3 className="font-display text-xl font-bold text-navy leading-snug">
                Join an event, online or in person
              </h3>
              <p className="text-xs text-muted leading-relaxed pt-0.5">
                Check upcoming dates and reserve your place in a minute.
              </p>
            </div>
          </Link>
        </motion.div>

        {/* 4. Supporter (2 cols, warm pale-sun accent card) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
          className="md:col-span-2"
        >
          <Link
            href="/donate"
            className="group flex flex-col justify-between h-full rounded-[26px] bg-pale-sun/80 border border-sun-yellow/55 p-5 hover:shadow-[0_14px_34px_rgba(7,38,61,0.08)] hover:-translate-y-1 transition-all duration-300 gap-5"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-navy text-sun-yellow flex items-center justify-center">
                <Heart className="w-5 h-5 fill-sun-yellow" />
              </span>
              <span className="w-8 h-8 rounded-full bg-white group-hover:bg-navy group-hover:text-sun-yellow text-navy flex items-center justify-center transition-all">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-navy/70">
                Supporter
              </p>
              <h3 className="font-display text-xl font-bold text-navy leading-snug">
                Help a child take the next step
              </h3>
              <p className="text-xs text-navy/75 leading-relaxed pt-0.5">
                Support learning and life skills with a one-time or monthly gift.
              </p>
            </div>
          </Link>
        </motion.div>

        {/* 5. Volunteer (2 cols, clean white card) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.26, ease: EASE }}
          className="md:col-span-2"
        >
          <Link
            href="/community"
            className="group flex flex-col justify-between h-full rounded-[26px] bg-white border border-line p-5 hover:border-brand-blue/40 hover:shadow-[0_14px_34px_rgba(7,38,61,0.08)] hover:-translate-y-1 transition-all duration-300 gap-5"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-sky-mist text-brand-blue flex items-center justify-center">
                <HandHeart className="w-5 h-5" />
              </span>
              <span className="w-8 h-8 rounded-full bg-cloud group-hover:bg-navy group-hover:text-sun-yellow text-navy flex items-center justify-center transition-all">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                Volunteer
              </p>
              <h3 className="font-display text-xl font-bold text-navy leading-snug">
                Share your time and what you know
              </h3>
              <p className="text-xs text-muted leading-relaxed pt-0.5">
                Mentor, teach, or help behind the scenes — in person or remotely.
              </p>
            </div>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
