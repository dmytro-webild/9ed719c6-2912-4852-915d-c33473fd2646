"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="medium"
        background="blurBottom"
        cardStyle="outline"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="R&R Scooter Repair"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Professional Scooter & E-Bike Repair in Miami"
      description="Fast, friendly, and reliable service. We keep you moving with 24-hour repair options and unbeatable prices."
      buttons={[
        {
          text: "Get a Quote",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-with-electric-bicycle-city-using-smartphone_23-2149026604.jpg",
          imageAlt: "electric scooter repair shop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-business-woman-riding-electro-scooter-by-ofice-center_1303-31438.jpg",
          imageAlt: "electric scooter repair shop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-repairing-bicycle_1170-2517.jpg",
          imageAlt: "electric scooter repair shop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/bike-creation-workshop_23-2148866660.jpg",
          imageAlt: "electric scooter repair shop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/technician-with-car-detail-garage_23-2147897965.jpg",
          imageAlt: "electric scooter repair shop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-repairing-bicycle_23-2148138537.jpg",
          imageAlt: "electric scooter repair shop",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Expert Care for Your Ride"
      description="At R&R Scooter Repair, we pride ourselves on being the go-to shop in Miami for all your E-bike and scooter needs. Whether it's a flat tire, battery issue, or performance upgrade, our experienced team provides quick, high-quality work to get you back on the road safely."
      bulletPoints={[
        {
          title: "Fast Turnaround",
          description: "We understand you need your ride back ASAP.",
        },
        {
          title: "Expert Staff",
          description: "Friendly professionals with deep technical knowledge.",
        },
        {
          title: "24-Hour Service",
          description: "We are available when you need us most.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/portrait-beautiful-brunette-female-wearing-working-clothes-apron-goggles-working-sharpening-machine-workshop_613910-19743.jpg"
      imageAlt="friendly mechanic smiling"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          label: "Maintenance",
          title: "Standard Tune-ups",
          items: [
            "Brake adjustment",
            "Tire pressure check",
            "Chain lubrication",
          ],
        },
        {
          id: "f2",
          label: "Repair",
          title: "Component Replacement",
          items: [
            "Flat tire replacement",
            "Battery repair",
            "Motor diagnostics",
          ],
        },
        {
          id: "f3",
          label: "Upgrade",
          title: "Performance Tuning",
          items: [
            "Controller flashing",
            "Tire upgrades",
            "Performance lighting",
          ],
        },
      ]}
      title="Comprehensive Services"
      description="We handle everything from minor repairs to major performance upgrades."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "376+",
          description: "Happy Customers",
        },
        {
          id: "m2",
          value: "4.7★",
          description: "Google Rating",
        },
        {
          id: "m3",
          value: "24/7",
          description: "Commitment",
        },
      ]}
      title="Our Impact"
      description="Trusted by hundreds of Miami riders."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Yoenia Abreu",
          role: "Rider",
          testimonial: "Excellent service. Super quick, in & out. 24 hour service. Definitely can't beat their prices!",
          imageSrc: "http://img.b2bpic.net/free-photo/man-riding-eco-scooter-city_23-2149019533.jpg",
        },
        {
          id: "t2",
          name: "Michael S.",
          role: "E-bike User",
          testimonial: "Great place, fast and good work, and friendly staff.",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-smiley-man-near-electric-scooter_23-2149356837.jpg",
        },
        {
          id: "t3",
          name: "David R.",
          role: "Scooter Commuter",
          testimonial: "Professional, reliable, and fair pricing. Highly recommend.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-riding-eco-scooter-city_23-2149019534.jpg",
        },
        {
          id: "t4",
          name: "Sarah L.",
          role: "Student",
          testimonial: "My go-to spot for any repairs. Always friendly.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-handsome-man-with-shoulder-bag-standing-his-electric-scooter_342744-411.jpg",
        },
        {
          id: "t5",
          name: "Carlos M.",
          role: "Rider",
          testimonial: "Very satisfied with the quick turnaround.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-asian-man-leather-jacket-sittibg-motorcycle-with-smartphone-outdoors_1098-19100.jpg",
        },
      ]}
      title="What Riders Say"
      description="We appreciate the trust our community places in us."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do you offer 24/7 service?",
          content: "Yes, we prioritize customer needs and offer flexible service hours.",
        },
        {
          id: "q2",
          title: "Can you repair my brand of E-bike?",
          content: "We work with almost all major scooter and E-bike brands.",
        },
        {
          id: "q3",
          title: "Where are you located?",
          content: "We are at 1701 NW 41st St, Miami, FL 33142.",
        },
      ]}
      sideTitle="Frequently Asked Questions"
      sideDescription="Everything you need to know about our repair services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Get Your Repair Scheduled"
      description="Call us at (305) 301-0664 or leave your email for a callback."
      imageSrc="http://img.b2bpic.net/free-photo/close-up-man-repairing-bike_23-2148932605.jpg"
      mediaAnimation="slide-up"
      imageAlt="scooter repair storefront miami"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="R&R Scooter Repair"
      copyrightText="© 2024 R&R Scooter Repair. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
