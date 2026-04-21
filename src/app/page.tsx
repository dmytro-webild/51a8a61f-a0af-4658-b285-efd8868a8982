"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSmall"
        background="fluid"
        cardStyle="subtle-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      brandName="PortfolioPro"
      navItems={[
        { name: "About", id: "about" },
        { name: "Works", id: "works" },
        { name: "Testimonials", id: "testimonials" },
        { name: "Contact", id: "contact" },
      ]}
      button={{
        text: "Login / Signup",        onClick: () => (window.location.href = "/login")
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{ variant: "gradient-bars" }}
      title="Showcasing Famous Works & Companies"
      description="A premier platform dedicated to discovering, evaluating, and connecting with industry-leading companies and their most celebrated projects."
      leftCarouselItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/futuristic-architecture-white-building-with-gardens_23-2152006109.jpg" },
        { imageSrc: "http://img.b2bpic.net/free-photo/apartment-diy-decoration-furnishing-interior_53876-120878.jpg" }
      ]}
      rightCarouselItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/view-modern-futuristic-work-space-with-furniture_23-2151797641.jpg" },
        { imageSrc: "http://img.b2bpic.net/free-photo/white-sports-equipment_23-2151920908.jpg" }
      ]}
      buttons={[
        { text: "View Projects", href: "#works" },
        { text: "Contact Us", href: "#contact" },
      ]}
      avatarText="Trusted by 500+ global partners"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Curated Excellence"
      description="We aggregate the world's most innovative companies and iconic works, providing a bridge between high-quality craftsmanship and those seeking excellence."
      imageSrc="http://img.b2bpic.net/free-photo/co-workers-having-relaxing-time_1098-836.jpg"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        { title: "Industry Database", description: "Detailed profiles of global industry leaders.", imageSrc: "http://img.b2bpic.net/free-photo/front-view-modern-skyscrapers-office-buildings_23-2148836775.jpg" },
        { title: "Project Portfolio", description: "High-resolution insights into famous works.", imageSrc: "http://img.b2bpic.net/free-photo/beautiful-luxury-sofa_74190-6516.jpg" },
        { title: "Smart Discovery", description: "AI-powered search for finding partners.", imageSrc: "http://img.b2bpic.net/free-photo/architectural-blueprints_1359-438.jpg" },
      ]}
      title="Our Features"
      description="Everything you need to navigate the ecosystem of modern corporate achievement."
    />
  </div>

  <div id="works" data-section="works">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        { id: "p1", brand: "Visionary Corp", name: "Cloud Infrastructure", price: "Famous", rating: 5, reviewCount: "500+", imageSrc: "http://img.b2bpic.net/free-photo/modern-building-architecture-design_23-2148252762.jpg" },
        { id: "p2", brand: "Design Labs", name: "Creative Hub", price: "Iconic", rating: 5, reviewCount: "300+", imageSrc: "http://img.b2bpic.net/free-photo/still-life-fashion-designer-s-office_23-2150543698.jpg" },
      ]}
      title="Featured Works"
      description="A handpicked collection of works and company success stories that redefine standards."
    />
  </div>

  <div id="proof" data-section="proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={["Innovate Corp", "Design Lab", "Urban Solutions", "Green Future", "Tech Pioneers"]}
      title="Recognized By"
      description="The world's leading organizations rely on our data to find their next strategic partner."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        { id: "t1", name: "Alice Wong", handle: "@awong", testimonial: "The insights provided into companies are unparalleled.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/close-up-positive-businesswoman_1098-3531.jpg" },
      ]}
      showRating={true}
      title="Community Voices"
      description="What industry leaders say about our database."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        { id: "q1", title: "Can I list a company?", content: "Yes, contact us to submit your company profile." },
        { id: "q2", title: "How do I search?", content: "Use our filters to sort by industry and impact." },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/executives-looking-new-strategy_1098-1869.jpg"
      title="Common Questions"
      description="Everything you need to know about our platform."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{ variant: "plain" }}
      tag="Get In Touch"
      title="Ready to Showcase?"
      description="List your company or contact us for partnership inquiries."
      imageSrc="http://img.b2bpic.net/free-photo/black-cubes-background-abstract_1123-401.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/top-view-colorful-paper-shapes_23-2148428593.jpg"
      logoText="PortfolioPro"
      columns={[]}
      onPrivacyClick={() => (window.location.href = "/privacy")}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}