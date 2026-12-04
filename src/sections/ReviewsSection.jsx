import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin, ShieldCheck, Instagram, Star } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { VERIFIED_GOOGLE_REVIEWS } from '../data/reviews';
import { BUSINESS_INFO } from '../data/business';

export default function ReviewsSection() {
  const hasVerifiedReviews = VERIFIED_GOOGLE_REVIEWS.length > 0;

  return (
    <section id="reviews" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Customer Reviews"
          title="Verified Google Business Profile & Traveller Feedback"
          subtitle="We value authentic customer feedback. View real traveller reviews and ratings directly on our official Google Business Profile."
        />

        {hasVerifiedReviews ? (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFIED_GOOGLE_REVIEWS.map((review) => (
              <div
                key={review.id}
                className="rounded-2xl bg-surface-50 border border-slate-200/80 p-6 shadow-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-gold-500">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="font-bold text-navy-900">{review.author}</span>
                  <span className="text-slate-500">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="mt-10 max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 text-white p-6 sm:p-10 shadow-card-hover border border-white/10"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-400/30 text-gold-400 text-xs font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Authentic Google Reviews Only</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold">
                  Check Real Customer Reviews on Google
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  To keep our feedback 100% authentic, we link directly to our verified{' '}
                  <strong className="text-white">{BUSINESS_INFO.name}</strong> Google Business Profile rather than displaying unverified quotes. Read traveller experiences or share your own review after your trip.
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-300 pt-1">
                  <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>Korlagunta, Maruthi Nagar, Tirupati, Andhra Pradesh</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 shrink-0">
                <a
                  href={BUSINESS_INFO.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm shadow-md transition-colors"
                >
                  <span>View Google Business Profile</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/15 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-gold-400" />
                  <span>Follow {BUSINESS_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
