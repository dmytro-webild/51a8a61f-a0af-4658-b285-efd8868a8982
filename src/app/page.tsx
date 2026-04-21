"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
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
      <NavbarStyleApple
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Works",
          id: "works",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="PortfolioPro"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Showcasing Visionary Excellence"
      description="We partner with industry-defining companies to execute iconic projects that push the boundaries of what is possible."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-architecture-white-building-with-gardens_23-2152006109.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/apartment-diy-decoration-furnishing-interior_53876-120878.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cozy-lively-home-interior-design_23-2151118999.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-walking-with-colleague-outside-office-building_107420-74361.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/worker-creative-office-uses-cad-software-design-house-interior_482257-125210.jpg",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-modern-futuristic-work-space-with-furniture_23-2151797641.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/white-sports-equipment_23-2151920908.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/bird-s-eye-view-shanghai_1127-3985.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-architecture-building-with-geometric-facade-clean-lines-clear-sky_41433-196.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/illustrators-tools-arrangement-still-life_23-2150163117.jpg",
        },
      ]}
      buttons={[
        {
          text: "View Projects",
          href: "#works",
        },
        {
          text: "Contact Us",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/business-woman-with-crossed-arms-smiling_23-2148095677.jpg",
          alt: "Business woman with crossed arms smiling",
        },
        {
          src: "http://img.b2bpic.net/free-photo/serious-beautiful-middle-aged-business-woman_1262-3072.jpg",
          alt: "Serious Beautiful Middle-aged Business Woman",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-beautiful-middle-aged-business-woman_1262-3085.jpg",
          alt: "Smiling Beautiful Middle-aged Business Woman",
        },
        {
          src: "http://img.b2bpic.net/free-photo/well-dressed-employee-outdoors_1098-2197.jpg",
          alt: "Well-dressed employee outdoors",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-businessman-smiling_23-2147985511.jpg",
          alt: "Portrait of businessman smiling",
        },
      ]}
      avatarText="Trusted by 500+ global partners"
      marqueeItems={[
        {
          type: "text",
          text: "Innovation",
        },
        {
          type: "text",
          text: "Design",
        },
        {
          type: "text",
          text: "Architecture",
        },
        {
          type: "text",
          text: "Strategy",
        },
        {
          type: "text",
          text: "Growth",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Our Approach"
      description="With over 20 years of experience, we specialize in translating complex business challenges into aesthetic and functional masterpieces."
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
        {
          title: "Corporate Identity",
          description: "Defining the visual and functional soul of global brands.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-modern-skyscrapers-office-buildings_23-2148836775.jpg",
        },
        {
          title: "Architectural Design",
          description: "Constructing landmarks that define modern cityscapes.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-luxury-sofa_74190-6516.jpg",
        },
        {
          title: "Strategic Consulting",
          description: "Optimizing growth pathways for high-impact companies.",
          imageSrc: "http://img.b2bpic.net/free-photo/architectural-blueprints_1359-438.jpg",
        },
      ]}
      title="Core Services"
      description="Our expertise spans across diverse sectors, ensuring every partnership results in measurable impact."
    />
  </div>

  <div id="works" data-section="works">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Global Tech",
          name: "Cloud Infrastructure",
          price: "High Impact",
          rating: 5,
          reviewCount: "500+",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-building-architecture-design_23-2148252762.jpg",
        },
        {
          id: "p2",
          brand: "Design Co.",
          name: "Retail Space",
          price: "Renovation",
          rating: 5,
          reviewCount: "300+",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-fashion-designer-s-office_23-2150543698.jpg",
        },
        {
          id: "p3",
          brand: "Auto Group",
          name: "Manufacturing Hub",
          price: "Scaling",
          rating: 5,
          reviewCount: "200+",
          imageSrc: "http://img.b2bpic.net/free-photo/luxurious-dining-room-with-garden-view_23-2152008199.jpg",
        },
        {
          id: "p4",
          brand: "Fashion House",
          name: "Brand Relaunch",
          price: "Creative",
          rating: 5,
          reviewCount: "400+",
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-school-classroom-future-students_23-2150906110.jpg",
        },
        {
          id: "p5",
          brand: "Urban City",
          name: "Public Park",
          price: "Sustainability",
          rating: 5,
          reviewCount: "100+",
          imageSrc: "http://img.b2bpic.net/free-photo/architectural-blueprints_1359-437.jpg",
        },
        {
          id: "p6",
          brand: "Green Tech",
          name: "Renewable Campus",
          price: "Engineering",
          rating: 5,
          reviewCount: "600+",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-view-himalayan-footbridge-crossing-drac-near-lake-monteynard_268835-3840.jpg",
        },
      ]}
      title="Featured Projects"
      description="A curated selection of our most successful engagements with industry leaders."
    />
  </div>

  <div id="proof" data-section="proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Innovate Corp",
        "Design Lab",
        "Urban Solutions",
        "Green Future",
        "Tech Pioneers",
        "Global Reach",
        "Creative Minds",
      ]}
      title="Trusted by Leaders"
      description="We are proud to work alongside some of the world's most innovative organizations."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Alice Wong",
          handle: "@awong",
          testimonial: "Their work fundamentally changed our trajectory.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-positive-businesswoman_1098-3531.jpg",
        },
        {
          id: "t2",
          name: "Bob Smith",
          handle: "@bsmith",
          testimonial: "Professional, efficient, and vision-driven.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-bearded-black-man-wool-suit_613910-15972.jpg",
        },
        {
          id: "t3",
          name: "Charlie Day",
          handle: "@cday",
          testimonial: "The best creative partners we've had.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-professional_1098-12931.jpg",
        },
        {
          id: "t4",
          name: "Dana Lee",
          handle: "@dlee",
          testimonial: "Exceeded all expectations on every project.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-volunters-working-together_23-2149196103.jpg",
        },
        {
          id: "t5",
          name: "Eli Stone",
          handle: "@estone",
          testimonial: "An incredible eye for complex details.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-developing-photos_23-2149893918.jpg",
        },
      ]}
      showRating={true}
      title="Client Stories"
      description="Hear directly from the partners and companies we serve."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "How do we start?",
          content: "Reach out through our contact form and we'll schedule a discovery call.",
        },
        {
          id: "q2",
          title: "What is the timeline?",
          content: "Every project is different, but we typically outline clear milestones.",
        },
        {
          id: "q3",
          title: "Do you offer remote?",
          content: "Yes, we work with global partners seamlessly through digital channels.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/executives-looking-new-strategy_1098-1869.jpg"
      title="Common Questions"
      description="Learn more about our collaborative process and engagement models."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Get In Touch"
      title="Ready to Partner?"
      description="Let's build something significant together."
      imageSrc="http://img.b2bpic.net/free-photo/black-cubes-background-abstract_1123-401.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/top-view-colorful-paper-shapes_23-2148428593.jpg"
      logoText="PortfolioPro"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Works",
              href: "#works",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
