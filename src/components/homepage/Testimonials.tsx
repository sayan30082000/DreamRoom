"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, PenLine } from "lucide-react";
import { site } from "@/lib/data/site";
import { testimonials } from "@/lib/data/testimonials";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ReviewCurve } from "./ReviewCurve";

// The review form (and its validator) loads when someone heads for the button, not with the page.
const loadReviewDialog = () => import("@/components/reviews/ReviewDialog");
const ReviewDialog = dynamic(() => loadReviewDialog().then((module) => module.ReviewDialog), { ssr: false });

/** Client stories: a curved wall of photo reviews (ReviewCurve), with the calls to action under it. */
export function Testimonials() {
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewUsed, setReviewUsed] = useState(false);
  const openReview = () => {
    setReviewUsed(true);
    setReviewOpen(true);
  };

  return (
    <section aria-labelledby="stories-title" className="overflow-hidden bg-ivory py-section md:py-section-lg">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Client stories"
          title={<span id="stories-title">Heard in the rooms we designed.</span>}
          description="Sample stories for now: DreamRoom is a demo studio, so these clients are made up. Real reviews will replace them as they come in."
        />
      </Container>

      <div className="mt-12 md:mt-16">
        <ReviewCurve reviews={testimonials} />
      </div>

      <Container className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-4">
        <Button href="/studio" size="lg" arrow>
          Design your room
        </Button>
        <Button
          variant="secondary"
          size="lg"
          onClick={openReview}
          onPointerEnter={() => void loadReviewDialog()}
          onFocus={() => void loadReviewDialog()}
        >
          <PenLine aria-hidden strokeWidth={1.6} className="size-4" />
          Write a review
        </Button>
        {site.reviewsUrl && (
          <a
            href={site.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-1.5 pb-0.5 text-ui font-semibold text-ink"
          >
            Read all reviews
            <ArrowUpRight aria-hidden strokeWidth={1.6} className="size-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </Container>
      {reviewUsed && <ReviewDialog open={reviewOpen} onClose={() => setReviewOpen(false)} />}
    </section>
  );
}
