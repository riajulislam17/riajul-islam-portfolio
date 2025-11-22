import { Geist, Geist_Mono } from "next/font/google";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Footer from "@/components/Footer";
import Head from "next/head";
import { siteConfig, personalInfo } from "@/utils/constants";

// Lazy load below-fold components for better performance
const Skills = dynamic(() => import("@/components/Skills"), { ssr: true });
const Experience = dynamic(() => import("@/components/Experience"), { ssr: true });
const Projects = dynamic(() => import("@/components/Projects"), { ssr: true });
// const Testimonials = dynamic(() => import("@/components/Testimonials"), { ssr: true });
const GitHubActivity = dynamic(() => import("@/components/GitHubActivity"), { ssr: true });
const Blog = dynamic(() => import("@/components/Blog"), { ssr: true });
const Contact = dynamic(() => import("@/components/Contact"), { ssr: true });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export default function Home() {
  const siteUrl = "https://riajulislam.dev"; // Update with your actual domain

  return (
    <>
      <Head>
        {/* Primary Meta Tags */}
        <title>{siteConfig.title}</title>
        <meta name="title" content={siteConfig.title} />
        <meta name="description" content={siteConfig.description} />
        <meta name="keywords" content={siteConfig.keywords.join(", ")} />
        <meta name="author" content={siteConfig.author} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.svg" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:title" content={siteConfig.title} />
        <meta property="og:description" content={siteConfig.description} />
        <meta property="og:image" content={`${siteUrl}/og-image.png`} />
        <meta property="og:site_name" content={personalInfo.name} />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={siteUrl} />
        <meta name="twitter:title" content={siteConfig.title} />
        <meta name="twitter:description" content={siteConfig.description} />
        <meta name="twitter:image" content={`${siteUrl}/og-image.png`} />

        {/* Canonical URL */}
        <link rel="canonical" href={siteUrl} />

        {/* Theme Color */}
        <meta name="theme-color" content="#8b5cf6" />
        <meta name="msapplication-TileColor" content="#8b5cf6" />

        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.github.com" />

        {/* DNS Prefetch */}
        <link rel="dns-prefetch" href="https://api.github.com" />
      </Head>
      <div className={`${geistSans.variable} ${geistMono.variable} font-sans`}>
        <Header />
        <main role="main">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          {/* <Testimonials /> */}
          <GitHubActivity />
          {/* <Blog /> */}
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
