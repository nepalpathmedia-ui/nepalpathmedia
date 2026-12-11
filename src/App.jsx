import React, { useState, useEffect, useRef } from 'react';
import {
  Globe,
  ArrowUpRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Check,
  Sparkles,
  Code2,
  Video,
  TrendingUp,
  PenTool,
  Server,
  Camera,
  MapPin,
  Phone,
  Mail,
  Send,
  BookOpen,
  Search,
  X,
  CheckCircle2,
  Menu,
  RotateCcw,
  Calendar,
  Award,
  Users,
  Briefcase,
  Quote,
  Layers,
  FileCheck2
} from 'lucide-react';

/**
 * BRAND PALETTE TOKENS (Wine Red & Soft Blue Minimalist System)
 * Primary Wine Red: #722F37 | Deep Wine: #5A1A22
 * Secondary Soft Blue: #7AA2C4 | Light Soft Blue: #A7C7E7 | Ice Blue Tint: #F4F8FB | Border Blue: #E2ECF5
 * Charcoal Text: #1C1E26 | Muted Slate: #5A6275
 */

// ============================================================================
// SELECTED WORKS PHOTOS
// Put your own photos in /public/works/ using these exact file names
// (recommended: 1600 x 1000 px, JPG or WebP, under 300 KB each).
// If a file is missing, a neutral placeholder image is shown instead.
// ============================================================================
const WORK_PHOTOS = {
  'work-1': '/works/work-1.jpg',
  'work-2': '/works/work-2.jpg',
  'work-3': '/works/work-3.jpg',
  'work-4': '/works/work-4.jpg'
};

const WORK_PLACEHOLDER =
  'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1200&q=80';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  service: 'Web Services',
  message: ''
};

// ============================================================================
// 1. MULTI-LINGUAL DICTIONARY (ENGLISH, JAPANESE, NEPALI)
// ============================================================================
const TRANSLATIONS = {
  en: {
    langName: 'English',
    langCode: 'EN',
    nav: {
      home: 'Home',
      services: 'Services',
      works: 'Works',
      ceo: 'CEO Message',
      process: 'Process',
      pricing: 'Pricing',
      blog: 'Blog',
      contact: 'Contact',
      cta: 'Get a Quote'
    },
    hero: {
      badge: 'Your Digital Partner • Nepal to Japan',
      headlineStart: 'Deliver a powerful digital presence at an ',
      headlineHighlight: 'affordable price',
      headlineEnd: ', with zero compromises.',
      subheadline:
        'Web, media, marketing, print and photography-everything you need for a strong digital presence, in one place.',
      primaryCta: 'Get a Free Quote',
      secondaryCta: 'Explore Services',
      officeBadge1: 'MO: Dhading, Nepal',
      officeBadge2: 'RO: Tokyo, Japan',
      carouselLabel: 'Interactive Service Showcase',
      slides: [
        {
          id: 'web',
          tag: '01 / Web Solutions',
          title: 'Modern Web & App Development',
          desc: 'Fast, SEO-optimized single-page applications, corporate websites, and e-commerce platforms.'
        },
        {
          id: 'media',
          tag: '02 / Media Production',
          title: 'Commercial Video & Motion',
          desc: 'High-impact promotional films, social reels, and bilingual storytelling for global audiences.'
        },
        {
          id: 'marketing',
          tag: '03 / Digital Growth',
          title: 'Data-Driven SEO & Marketing',
          desc: 'Search engine dominance, targeted campaigns, and measurable lead generation across markets.'
        },
        {
          id: 'graphic',
          tag: '04 / Brand Identity',
          title: 'Minimalist Graphic & UI Design',
          desc: 'Timeless visual systems, brand guidelines, packaging, and intuitive user interfaces.'
        },
        {
          id: 'system',
          tag: '05 / Reliability',
          title: '24/7 System Maintenance',
          desc: 'Proactive security patching, monitoring, and seamless technical support.'
        },
        {
          id: 'photo',
          tag: '06 / Visual Studio',
          title: 'Commercial & Product Photography',
          desc: 'Crisp editorial, culinary, and brand photography crafted in Nepal & Tokyo.'
        }
      ]
    },
    services: {
      eyebrow: 'What We Offer',
      title: 'We help your business grow and succeed',
      subtitle:
        'End-to-end digital solutions tailored to your goals—combining minimalist aesthetics with high conversion performance.',
      inquireBtn: 'Inquire Service',
      items: [
        {
          num: '01',
          key: 'Web Services',
          title: 'Web Services',
          desc: 'Custom web services designed to meet the unique needs of your business, from custom web development to reliable management.'
        },
        {
          num: '02',
          key: 'Media Services',
          title: 'Media Services',
          desc: 'High-impact digital content creation, commercial video, audio mastering, and engaging multimedia that tells your brand story & captivates your audience'
        },
        {
          num: '03',
          key: 'Marketing Services',
          title: 'Marketing Services',
          desc: 'Data-driven SEO, targeted social media campaigns, & strategic growth marketing designed to maximize your online visibility & drive conversions'
        },
        {
          num: '04',
          key: 'Design & Printing',
          title: 'Design & Printing',
          desc: 'Professional design & high-quality print solutions for your branding, marketing & merchandise that makes a lasting impressions.'
        },
        {
          num: '05',
          key: 'Operation Assistance',
          title: 'Operation Assistance',
          desc: 'Continous website maintenance, real-time troubleshooting, & constant content updates to keep your platform secure, fast, & running smoothly.'
        },
        {
          num: '06',
          key: 'Photography',
          title: 'Photography',
          desc: 'Commercial product photography, corporate headshots, & event coverage captured with premium quality to elevate your brands visual presence.'
        }
      ]
    },
    works: {
      eyebrow: 'Selected Works',
      title: 'Recent Projects & Digital Craft',
      subtitle:
        'A curated look at web platforms, visual identities, and commercial campaigns delivered across Nepal and Japan.',
      viewSimilarBtn: 'Request Similar Project',
      items: [
        {
          id: 'work-1',
          category: 'E-Commerce & Web App',
          location: 'Tokyo, Japan',
          title: 'Tokyo Horology & Luxury Boutique',
          desc: 'High-speed React storefront with curated watch catalog, bilingual inquiry flow, and studio macro photography.'
        },
        {
          id: 'work-2',
          category: 'Full-Stack E-Commerce',
          location: 'Nepal & Japan',
          title: 'Cross-Border Asian Grocery Platform',
          desc: 'End-to-end online store featuring live inventory management, order tracking, and mobile-first checkout.'
        },
        {
          id: 'work-3',
          category: 'Hospitality & Local SEO',
          location: 'Shinjuku, Tokyo',
          title: 'Himalayan Dining & Café Digital Presence',
          desc: 'Trilingual menu showcase, table reservation integration, and local Google Maps SEO optimization.'
        },
        {
          id: 'work-4',
          category: 'Editorial & Media Portal',
          location: 'Dhading & Kathmandu',
          title: 'Nepal–Japan Community & Career Guide',
          desc: 'Fast-loading content portal delivering practical living guides, travel resources, and SEO articles.'
        }
      ]
    },
    ceo: {
      eyebrow: 'Leadership & Vision',
      title: 'Message from Our Founder',
      salutation: 'Dear Partners and Friends,',
      paragraphs: [
        'When we founded nepalpathmedia, our mission was clear: world-class digital presence should never be locked behind prohibitive agency fees. Every ambitious business, startup, restaurant, and enterprise—whether in the heart of Tokyo or the growing towns of Nepal—deserves a fast, trustworthy, and memorable online presence.',
        'By uniting our creative hub in Dhading, Nepal with our strategy operations in Tokyo, Japan, we bring together the best of both worlds: Japanese attention to detail and punctuality, paired with Nepali creativity, dedication, and cost efficiency.',
        'We do not simply build websites or run campaigns—we walk beside you as a long-term technology partner committed to honest and affordable pricing, clear communication, and zero compromises on quality.',
        'We help businesses simplify digital opreations with practical IT solutions, creative services, and reliable support - so you can work more effeciently adn focus on growth.'
      ],
      signatureName: 'Founder: Arjun Kumar Shrestha',
      signatureRole: 'nepalpathmedia • Dhading, Nepal & Tokyo, Japan',
      pillars: [
        {
          title: 'Affordability & Quality',
          desc: 'Affroable digital presence for everyone without compromising on the quality & deliveries.'
        },
        {
          title: 'Honest & Transparent Pricing',
          desc: 'Clear deliverables with zero hidden fees so your investment goes directly into measurable growth.'
        },
        {
          title: 'Japanese Standards, Nepali Agility',
          desc: 'Meticulous quality assurance combined with fast turnaround across time zones.'
        },
        {
          title: 'Long-Term Partnership',
          desc: 'Dedicated post-launch care, SEO evolution, and 24/7 technical support whenever you need us.'
        },
        {
          title: 'All Solutions on Single Roof',
          desc: 'Simplify the need and provide creative & reliable services.'
        }
      ],
      stats: [
        { value: '2+', label: 'Offices (NP & JP)' },
        { value: '7+', label: 'Years Experience' },
        { value: '50+', label: 'Projects Delivered' },
        { value: '10+', label: 'Long-Term Partners' }
      ]
    },
    process: {
      eyebrow: 'How We Work',
      title: 'Simple solutions, from idea to execution.',
      steps: [
        {
          num: '01',
          title: 'Discover & Understand',
          desc: 'We learn about your business, goals, audience and requirements to understand exactly what you need.'
        },
        {
          num: '02',
          title: 'Plan & Dessign',
          desc: 'We create a clear strategy and develop a design that matches your brand, vision and business objectives.'
        },
        {
          num: '03',
          title: 'Build & Launch',
          desc: 'We turn the plan into reality through professional web design, eCommerce, photography and other digital services.'
        },
        {
          num: '04',
          title: 'Support & Continuous Growth',
          desc: 'We provide ongoing support improvements & digital solutions to help your business grow & stay connected with your customers.'
        }
      ]
    },
    pricing: {
      eyebrow: 'Transparent Plans',
      title: 'Choose the right solution for your business',
      popularBadge: 'Most Recommended',
      selectBtn: 'Select This Plan',
      plans: [
        {
          id: 'Starter Plan',
          name: 'Starter Plan',
          tagline: 'Ideal for startups, cafés, and personal brands launching online.',
          price: 'NPR 4,999',
          period: '/ starting',
          featured: false,
          features: [
            'Responsive Single-Page Website',
            'Basic On-Page SEO & Speed Setup',
            'Direct Contact & Inquiry Forwarding',
            '1 Language Setup (EN / JA / NE)',
            '30 Days Post-Launch Support'
          ]
        },
        {
          id: 'Custom Enterprise',
          name: 'Custom Solution',
          tagline: 'Tailored full-scale production built around your exact business goals.',
          price: 'Custom',
          period: '/ tailored quote',
          featured: true,
          features: [
            'Custom website & eCommerce solutions',
            'Commercial Video & Photo Shoot',
            'Dedicated SEO & Ad Campaign Growth',
            'Flexible service combinations',
            'Personalized supoort'
          ]
        },
        {
          id: 'Business Plan',
          name: 'Business Plan',
          tagline: 'Complete digital presence with SEO blog & multilingual capabilities.',
          price: 'NPR 9,999',
          period: '/ starting',
          featured: false,
          features: [
            'Professional multi-page website',
            'SEO Blog Engine & Schema Markup',
            'Multi-Lingual Support (EN / JA / NE)',
            'Brand Graphic Kit & Social Banners',
            'Priority System Maintenance'
          ]
        }
      ]
    },
    blog: {
      eyebrow: 'NP Journals & Blogs',
      title: 'Our Experiences and Updates',
      subtitle:
        'Insights, Updates, Views, Impressions, and Discussions all in a place',
      allCategories: 'All',
      readMore: 'Read Article',
      seoReadyBadge: 'SEO Schema Ready',
      posts: [
        {
          id: 1,
          category: 'Web & SEO',
          date: 'Nov 20, 2026',
          readTime: '4 min read',
          title: 'Why Single-Page React Websites Boost Speed and Core Web Vitals in 2026',
          slug: 'single-page-react-websites-seo-speed-2026',
          metaDesc:
            'Discover how modern single-page React applications eliminate page reloads, improve user retention, and pair with structured blog content for top Google rankings.',
          excerpt:
            'Transitioning from legacy multi-page templates to a streamlined React architecture dramatically cuts load latency while keeping SEO rich through dynamic meta routing.',
          content: [
            'Modern users expect instant transitions. When visitors click between services, pricing, or case studies, waiting seconds for full page reloads increases bounce rates—especially on mobile networks in both Nepal and Japan.',
            'By consolidating your core brand experience into a fast Single-Page Application (SPA) paired with an integrated SEO Blog module, search engines can index rich, keyword-targeted articles while users enjoy seamless, app-like navigation.',
            'At nepalpathmedia, every renewal includes semantic HTML5 structure, OpenGraph tags, lightweight vector illustrations, and multilingual hreflang readiness.'
          ]
        },
        {
          id: 2,
          category: 'Cross-Border',
          date: 'Nov 08, 2026',
          readTime: '5 min read',
          title: 'Bridging Nepal and Japan: Designing Multilingual Digital Experiences',
          slug: 'bridging-nepal-japan-multilingual-web-design',
          metaDesc:
            'Learn best practices for building trilingual websites in English, Japanese, and Nepali that build instant trust with international customers.',
          excerpt:
            'From typography line-heights for Japanese Kanji and Devanagari scripts to culturally resonant color palettes, localization goes far beyond word-for-word translation.',
          content: [
            'Businesses operating between South Asia and Japan face a unique design challenge: balancing clean Japanese minimalism with warm, approachable storytelling.',
            'Proper font pairing, generous line spacing for Japanese and Nepali characters, and instant language switching without losing scroll context make international visitors feel immediately at home.',
            'Our Tokyo and Dhading teams collaborate daily to review copy natively in English, Japanese, and Nepali so your brand voice remains authentic in every market.'
          ]
        },
        {
          id: 3,
          category: 'Branding',
          date: 'Oct 24, 2026',
          readTime: '3 min read',
          title: 'Minimalist Visual Identity: How Wine Red & Soft Blue Build Brand Trust',
          slug: 'minimalist-visual-identity-wine-red-soft-blue',
          metaDesc:
            'Explore the psychology behind pairing deep wine red with calming soft blue for modern service agencies and corporate brands.',
          excerpt:
            'Replacing overly saturated neon gradients with refined heritage tones creates visual calm, improves readability, and elevates perceived brand authority.',
          content: [
            'Color psychology plays a decisive role in the first three seconds of a website visit. Deep Wine Red communicates passion, craftsmanship, and executive confidence.',
            'When balanced with airy Soft Blue surfaces and crisp white negative space, the interface feels trustworthy, transparent, and effortless to navigate.',
            'This restrained palette ensures your calls-to-action stand out naturally without visual fatigue.'
          ]
        },
        {
          id: 4,
          category: 'Branding',
          date: 'Nov 08, 2026',
          readTime: '2 min read',
          title: 'Bridging Nepal and Japan: Designing Multilingual Digital Experiences',
          slug: 'bridging-nepal-japan-multilingual-web-design',
          metaDesc:
            'Learn best practices for building trilingual websites in English, Japanese, and Nepali that build instant trust with international customers.',
          excerpt:
            'From typography line-heights for Japanese Kanji and Devanagari scripts to culturally resonant color palettes, localization goes far beyond word-for-word translation.',
          content: [
            'Businesses operating between South Asia and Japan face a unique design challenge: balancing clean Japanese minimalism with warm, approachable storytelling.',
            'Proper font pairing, generous line spacing for Japanese and Nepali characters, and instant language switching without losing scroll context make international visitors feel immediately at home.',
            'Our Tokyo and Dhading teams collaborate daily to review copy natively in English, Japanese, and Nepali so your brand voice remains authentic in every market.'
          ]
        }
      ]
    },
    contact: {
      eyebrow: 'Start a Conversation',
      title: 'Book a Service Now',
      subtitle:
        'Send us your project details and our team across Nepal and Japan will get back to you promptly with a tailored proposal.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g., Nepal path',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@company.com',
      phoneLabel: 'Phone / LINE / WhatsApp',
      phonePlaceholder: '+81 070-... or +977 98...',
      serviceLabel: 'Service or Plan Interest',
      messageLabel: 'Project Details',
      messagePlaceholder: 'Tell us about your website, timeline, or goals...',
      submitBtn: 'Submit Inquiry',
      sendingBtn: 'Sending Inquiry...',
      successTitle: 'Your message has been delivered.',
      successDesc:
        'Thank you for contacting nepalpathmedia. Our team will review your project details and get back to you soon.',
      errorMsg: 'Sorry, your message could not be sent. Please check your details and try again.',
      sendAnother: 'Send Another Inquiry'
    },
    footer: {
      aboutTitle: 'About nepalpathmedia',
      aboutDesc:
        'We are dedicated to helping businesses establish a powerful digital presence at an affordable price, with zero compromises. From design to execution, we elevate your digital footprint across Nepal, Japan, and beyond.',
      companyRegLabel: 'Registration No.',
      companyRegValue: 'Reg. No. 2294',
      phoneLabel: 'Phone Number',
      emailLabel: 'Email Us Here',
      officeLabel: 'Office Address',
      usefulLinks: 'Quick Navigation',
      servicesLinks: 'Core Services',
      returnTop: 'Back to Top',
      rights: 'Copyright © 2026 nepalpathmedia. All Rights Reserved.'
    }
  },

  // ==========================================================================
  // JAPANESE TRANSLATION (日本語)
  // ==========================================================================
  ja: {
    langName: '日本語',
    langCode: 'JA',
    nav: {
      home: 'ホーム',
      services: 'サービス',
      works: '制作実績',
      ceo: '代表メッセージ',
      process: '制作の流れ',
      pricing: '料金プラン',
      blog: 'ブログ・SEO',
      contact: 'お問い合わせ',
      cta: '無料お見積り'
    },
    hero: {
      badge: 'ネパールと日本をつなぐデジタルパートナー',
      headlineStart: '妥協を一切することなく、',
      headlineHighlight: '手頃な価格で,強力なデジタルプレゼンス',
      headlineEnd: 'を実現',
      subheadline:
        'ウェブ制作、メディア、マーケティング、印刷、映像制作―デジタルブランディングまでワンストップで支援します。',
      primaryCta: '無料相談・お見積り',
      secondaryCta: 'サービス一覧を見る',
      officeBadge1: '本社: ネパール・ダディン',
      officeBadge2: '支社: 日本・東京',
      carouselLabel: 'サービス紹介',
      slides: [
        {
          id: 'web',
          tag: '01 / ウェブソリューション',
          title: '最新のウェブ・アプリ制作',
          desc: '高速・SEO対策済みWeb制作｜企業向けウェブサイト・ECプラットフォーム'
        },
        {
          id: 'media',
          tag: '02 / メディア制作',
          title: 'プロモーション映像・動画編集',
          desc: '企業PR動画、SNSショート動画、多言語ナレーション付きコンテンツを制作。'
        },
        {
          id: 'marketing',
          tag: '03 / デジタル集客',
          title: '成果重視のSEO・マーケティング',
          desc: '検索上位表示、高精度なターゲティング、各市場でのリード獲得'
        },
        {
          id: 'graphic',
          tag: '04 / デザイン',
          title: 'ロゴ・グラフィック制作',
          desc: 'ブランドアイデンティティ、UIデザイン、印刷物をトータルデザイン。'
        },
        {
          id: 'system',
          tag: '05 / 保守・運用',
          title: 'システム保守・運用',
          desc: 'セキュリティ対策、定期アップデートで安心のサイト運用を実現。'
        },
        {
          id: 'photo',
          tag: '06 / 写真撮影',
          title: 'ビジネス・商品スチール撮影',
          desc: '東京およびネパール現地での店舗・商品・プロフィール撮影に対応します。'
        }
      ]
    },
    services: {
      eyebrow: '提供サービス',
      title: 'ビジネスの成長と成功を力強くサポート',
      subtitle:
        '企画設計からデザイン、開発、公開後のSEO運用まで、お客様の課題に合わせた最適なソリューションを提供します。',
      inquireBtn: 'このサービスを相談',
      items: [
        {
          num: '01',
          key: 'Web Services',
          title: 'Web制作・開発',
          desc: 'レスポンシブ対応の企業サイト、LP、Reactを用いた高速Webアプリケーションを制作します。'
        },
        {
          num: '02',
          key: 'Media Services',
          title: 'メディア・映像制作',
          desc: '魅力的なプロモーション動画の企画・編集、モーショングラフィックスを手掛けます。'
        },
        {
          num: '03',
          key: 'Marketing Services',
          title: 'SEO・Webマーケティング',
          desc: '検索エンジン最適化（SEO）、SNS広告運用、コンテンツマーケティングで集客を最大化。'
        },
        {
          num: '04',
          key: 'Graphic Designing',
          title: 'グラフィックデザイン',
          desc: '企業ロゴ、ブランドガイドライン、名刺・パンフレット、SNSバナーを洗練されたデザインで制作。'
        },
        {
          num: '05',
          key: 'System Maintenance',
          title: 'システム保守・運用管理',
          desc: 'Webサイトの定期メンテナンス、バックアップ、SSLセキュリティ強化を継続的にサポート。'
        },
        {
          num: '06',
          key: 'Photography',
          title: 'ビジネス・商品写真撮影',
          desc: '企業プロフィール、料理・商品撮影、イベント撮影を高品質なレタッチ付きでご提供。'
        }
      ]
    },
    works: {
      eyebrow: '制作実績・ポートフォリオ',
      title: '厳選されたプロジェクト実績',
      subtitle:
        '日本とネパールで手掛けたWebサイト、ECプラットフォーム、ブランディング事例の一部をご紹介します。',
      viewSimilarBtn: '同様の制作を相談する',
      items: [
        {
          id: 'work-1',
          category: 'EC・高級時計ブティック',
          location: '日本・東京',
          title: '東京ラグジュアリーウォッチ専門店サイト',
          desc: '高速Reactストアフロント、多言語お問い合わせ導線、スタジオマクロ商品撮影を統合。'
        },
        {
          id: 'work-2',
          category: 'フルスタックEC開発',
          location: 'ネパール・日本',
          title: 'クロスボーダー食料品オンラインストア',
          desc: 'リアルタイム在庫管理、注文ステータス管理、スマホ最適化決済を備えたECシステム。'
        },
        {
          id: 'work-3',
          category: '飲食・ローカルSEO',
          location: '東京・新宿',
          title: 'ヒマラヤンダイニング＆カフェ公式Web',
          desc: '3言語メニュー表示、予約導線設計、Googleマップ上位表示（MEO/SEO）対策を実施。'
        },
        {
          id: 'work-4',
          category: 'メディア・情報ポータル',
          location: 'ダディン・カトマンズ',
          title: '日ネ生活・キャリア情報メディア',
          desc: '日本生活ガイドや求人情報を高速配信するSEO最適化コンテンツプラットフォーム。'
        }
      ]
    },
    ceo: {
      eyebrow: 'トップメッセージ',
      title: '代表取締役 CEO からのメッセージ',
      salutation: 'パートナー企業様・お客様へ',
      paragraphs: [
        'nepalpathmediaを創業した当初から、私たちの信念は一貫しています。それは「妥協のない高品質なデジタル制作を、適正で納得のいく価格ですべての企業へ届けること」です。東京で挑戦する店舗や企業様も、ネパールで成長を続けるビジネスも、信頼感と成果につながるWebプレゼンスを持つべきだと考えています。',
        '私たちはネパール・ダディンの開発・クリエイティブ拠点と、日本・東京の戦略・品質管理拠点を直結させることで、日本基準の丁寧な品質管理・納期厳守と、ネパールチームの柔軟な機動力・高いコストパフォーマンスを融合させました。',
        '単なる制作会社としてではなく、お客様のビジネス成長に寄り添う長期的なデジタルパートナーとして、誠実な対応と確かな技術でお応えいたします。'
      ],
      signatureName: '代表取締役 CEO / 創業者',
      signatureRole: 'nepalpathmedia • ネパール・ダディン本社 / 日本・東京支社',
      pillars: [
        {
          title: '明瞭で誠実な価格設定',
          desc: '不透明な中間マージンを省き、ビジネスの成長に直結する高品質な制作を適正価格で提供します。'
        },
        {
          title: '日本品質とネパールの機動力',
          desc: '細部まで妥協しない品質チェックと、2拠点連携によるスピーディな開発体制を両立しています。'
        },
        {
          title: '公開後も続く長期パートナーシップ',
          desc: 'SEO改善、多言語運用、24時間体制の保守サポートまで継続的に伴走いたします。'
        }
      ],
      stats: [
        { value: '2+', label: '拠点 (ネパール・日本)' },
        { value: '7+', label: '年の業界経験' },
        { value: '50+', label: 'プロジェクト実績' },
        { value: '10+', label: '継続パートナー企業' }
      ]
    },
    process: {
      eyebrow: '制作プロセス',
      title: 'アイデアから公開まで、シンプルで確実な4ステップ。',
      steps: [
        {
          num: '01',
          title: 'ヒアリング・無料相談',
          desc: '現状の課題や目標を丁寧にお伺いし、最適なプランとスケジュールをご提案します。'
        },
        {
          num: '02',
          title: '戦略設計・デザイン',
          desc: 'ターゲットに響くUI構成、多言語SEO設計、洗練されたビジュアルデザインを作成します。'
        },
        {
          num: '03',
          title: '開発・コンテンツ実装',
          desc: '最新のWeb技術で高速かつ安全に構築。途中経過をご確認いただきながら進めます。'
        },
        {
          num: '04',
          title: '公開・SEO成長支援',
          desc: '本番公開、検索エンジン登録、アクセス解析の導入、公開後の運用保守まで伴走します。'
        }
      ]
    },
    pricing: {
      eyebrow: '料金プラン',
      title: 'ビジネス規模に合わせて選べるプラン',
      popularBadge: '一番人気・おすすめ',
      selectBtn: 'このプランを選択',
      plans: [
        {
          id: 'Starter Plan',
          name: 'スタータープラン',
          tagline: '個人事業主や店舗、スタートアップの立ち上げに最適。',
          price: 'NPR 4,999',
          period: '〜 / 初期費用',
          featured: false,
          features: [
            'レスポンシブ対応シングルページ制作',
            '基本SEO設定・表示速度最適化',
            'メール自動転送付きお問い合わせフォーム',
            '1言語対応（日本語 / 英語 / ネパール語）',
            '公開後30日間の無料サポート'
          ]
        },
        {
          id: 'Custom Enterprise',
          name: 'カスタムプラン',
          tagline: 'ご要望に合わせて柔軟に設計するオーダーメイド総合パッケージ。',
          price: 'Custom',
          period: '/ 個別お見積り',
          featured: true,
          features: [
            'フルスタックWeb・ECシステム開発',
            'プロモーション動画・スチール撮影',
            '専任チームによるSEO・Web広告運用',
            '独自API連携・クラウド基盤構築',
            '日本・ネパール専属ディレクター担当'
          ]
        },
        {
          id: 'Business Plan',
          name: 'ビジネスプラン',
          tagline: 'SEOブログ機能と多言語対応を備えた本格ビジネス仕様。',
          price: 'NPR 9,999',
          period: '〜 / 初期費用',
          featured: false,
          features: [
            'React製カスタムシングルページWeb構築',
            'SEO強化ブログ機能・構造化データ対応',
            '3言語マルチリンガル対応（日・英・ネ）',
            'ロゴ・SNS用グラフィックキット制作',
            '24時間体制の優先システム保守'
          ]
        }
      ]
    },
    blog: {
      eyebrow: 'ブログ・SEO情報',
      title: '制作実績と最新アップデート',
      subtitle:
        'Web技術、日ネ間のクロスボーダービジネス、検索エンジン最適化（SEO）に関する知見を発信しています。',
      allCategories: 'すべて',
      readMore: '記事を読む',
      newPostBtn: 'SEO記事を作成',
      seoReadyBadge: 'SEO構造化対応',
      posts: [
        {
          id: 1,
          category: 'Web & SEO',
          date: '2026年11月20日',
          readTime: '読了目安 4分',
          title: '2026年最新：ReactシングルページサイトがSEOと表示速度を高める理由',
          slug: 'single-page-react-websites-seo-speed-2026',
          metaDesc:
            'モダンなReactシングルページアプリケーションがページ遷移の待ち時間をなくし、ブログ機能と組み合わせることで検索順位を向上させる仕組みを解説します。',
          excerpt:
            '従来の複数ページ構成から洗練されたReactシングルページ構成へ刷新することで、圧倒的な表示速度とSEO記事による集客力を両立できます。',
          content: [
            '現代のWebユーザーは瞬時の画面表示を求めています。ページ移動のたびに読み込みが発生する従来のサイトでは、特にスマートフォン閲覧時の離脱率が高くなります。',
            'コアとなるサービス紹介を高速なシングルページに集約し、さらにSEO対策用のブログ記事システムを統合することで、快適な操作性と検索エンジンからの継続的な流入を同時に実現できます。',
            'nepalpathmediaでは、セマンティックHTML設計、メタタグ最適化、軽量なSVGアニメーション標準装備で貴社のWebサイトを刷新します。'
          ]
        },
        {
          id: 2,
          category: 'Cross-Border',
          date: '2026年11月8日',
          readTime: '読了目安 5分',
          title: 'ネパールと日本をつなぐ多言語Webデザインの重要ポイント',
          slug: 'bridging-nepal-japan-multilingual-web-design',
          metaDesc:
            '英語・日本語・ネパール語の3言語に対応し、国内外の顧客から信頼を獲得するWebサイト設計のベストプラクティス。',
          excerpt:
            '日本語の漢字・かなとネパール語のデーヴァナーガリー文字それぞれの可読性を高めるタイポグラフィ設計など、単なる翻訳を超えたローカライズを解説します。',
          content: [
            '日本と南アジアを結ぶビジネスでは、日本のミニマルで誠実なデザイン感覚と、親しみやすいストーリーテリングの調和が重要です。',
            '各言語に適した行間設計と、スクロール位置を保ったまま瞬時に切り替えられる言語スイッチャーにより、訪問者にストレスを与えません。',
            '東京とダディンの両拠点スタッフが連携し、自然な表現でブランドの魅力を伝えます。'
          ]
        },
        {
          id: 3,
          category: 'Branding',
          date: '2026年10月24日',
          readTime: '読了目安 3分',
          title: 'ワインレッド×ソフトブルーがもたらす洗練されたブランド信頼感',
          slug: 'minimalist-visual-identity-wine-red-soft-blue',
          metaDesc:
            '深みのあるワインレッドと柔らかなソフトブルーを組み合わせたミニマル配色が、企業の信頼性と視認性を高める理由。',
          excerpt:
            '過度なネオンカラーを抑え、落ち着きのあるワインレッドと清潔感あるソフトブルーを採用することで、上品で記憶に残るサイトデザインを実現します。',
          content: [
            'Webサイトを訪れて最初の3秒で、配色がブランドの印象を決定づけます。ワインレッドは情熱、職人気質、確かな信頼感を表現します。',
            'そこに透明感のあるソフトブルーと余白を組み合わせることで、情報が見やすく整理され、お問い合わせへの導線も自然に際立ちます。'
          ]
        }
      ]
    },
    contact: {
      eyebrow: 'お問い合わせ',
      title: 'サービスのご予約・無料相談',
      subtitle:
        '下記フォームよりお気軽にお問い合わせください。ネパールおよび日本の担当チームより迅速にご連絡いたします。',
      nameLabel: 'お名前',
      namePlaceholder: '例：高橋 健司 / Aarav Sharma',
      emailLabel: 'メールアドレス',
      emailPlaceholder: 'you@company.com',
      phoneLabel: 'お電話番号 / LINE / WhatsApp',
      phonePlaceholder: '+81 070-... または +977 98...',
      serviceLabel: 'ご希望のサービス・プラン',
      messageLabel: 'ご相談内容',
      messagePlaceholder: '制作したいサイトの内容、ご希望の納期などをご記入ください...',
      submitBtn: 'お問い合わせを送信する',
      sendingBtn: '送信中...',
      successTitle: 'メッセージが送信されました。',
      successDesc:
        'お問い合わせありがとうございます。担当チームが内容を確認のうえ、折り返しご連絡いたします。',
      errorMsg: '送信できませんでした。入力内容をご確認のうえ、再度お試しください。',
      sendAnother: '新しいお問い合わせを送る'
    },
    footer: {
      aboutTitle: 'nepalpathmediaについて',
      aboutDesc:
        '妥協のない高品質なデジタルプレゼンスを、納得の価格でご提供します。デザインから開発・運用まで、ネパールと日本から貴社のビジネス成長を支援します。',
      companyRegLabel: '法人登録番号',
      companyRegValue: 'OCR Nepal Reg. No. 345678/081/082',
      phoneLabel: '電話番号',
      emailLabel: 'メールアドレス',
      officeLabel: 'オフィス所在地',
      usefulLinks: 'ナビゲーション',
      servicesLinks: '主要サービス',
      replayLoader: 'テキストローダーを再生',
      returnTop: 'トップへ戻る',
      rights: 'Copyright © 2026 nepalpathmedia. All Rights Reserved.'
    }
  },

  // ==========================================================================
  // NEPALI TRANSLATION (नेपाली)
  // ==========================================================================
  ne: {
    langName: 'नेपाली',
    langCode: 'NE',
    nav: {
      home: 'गृहपृष्ठ',
      services: 'सेवाहरू',
      works: 'कार्यहरू',
      ceo: 'CEO को सन्देश',
      process: 'कार्यप्रणाली',
      pricing: 'मूल्य योजना',
      blog: 'ब्लग / SEO',
      contact: 'सम्पर्क',
      cta: 'कोटेशन लिनुहोस्'
    },
    hero: {
      badge: 'तपाईंको डिजिटल साझेदार • नेपालदेखि जापानसम्म',
      headlineStart: 'कुनै सम्झौता बिना, ',
      headlineHighlight: 'सुलभ मूल्यमा',
      headlineEnd: ' शक्तिशाली डिजिटल पहिचान बनाउनुहोस्।',
      subheadline:
        'जापानी गुणस्तर र नेपाली दक्षताको संयोजन। आधुनिक व्यवसायका लागि वेब विकास, मिडिया उत्पादन, ब्रान्डिङ र SEO सेवा।',
      primaryCta: 'निःशुल्क कोटेशन लिनुहोस्',
      secondaryCta: 'सेवाहरू हेर्नुहोस्',
      officeBadge1: 'मुख्य कार्यालय: धादिङ, नेपाल',
      officeBadge2: 'क्षेत्रीय कार्यालय: टोकियो, जापान',
      carouselLabel: 'सेवा एनिमेसन प्रदर्शनी',
      slides: [
        {
          id: 'web',
          tag: '०१ / वेब विकास',
          title: 'आधुनिक वेब र एप विकास',
          desc: 'छिटो चल्ने, SEO मैत्री सिंगल-पेज वेबसाइट र कर्पोरेट पोर्टल निर्माण।'
        },
        {
          id: 'media',
          tag: '०२ / मिडिया उत्पादन',
          title: 'व्यावसायिक भिडियो र मोशन ग्राफिक्स',
          desc: 'आकर्षक प्रमोशनल भिडियो, सोसल रिल्स र बहुभाषिक अडियो-भिजुअल सामग्री।'
        },
        {
          id: 'marketing',
          tag: '०३ / डिजिटल मार्केटिङ',
          title: 'नतिजामुखी SEO र डिजिटल प्रवर्द्धन',
          desc: 'गुगल सर्चमा शीर्ष स्थान र लक्षित विज्ञापनमार्फत व्यवसाय विस्तार।'
        },
        {
          id: 'graphic',
          tag: '०४ / ब्रान्ड पहिचान',
          title: 'मिनिमल ग्राफिक र UI डिजाइन',
          desc: 'आकर्षक लोगो, ब्रान्ड गाइडलाइन, र आधुनिक प्रयोगकर्ता-मैत्री डिजाइन।'
        },
        {
          id: 'system',
          tag: '०५ / सिस्टम मर्मत',
          title: '२४/७ सर्भर र वेबसाइट मर्मतसम्भार',
          desc: 'निरन्तर सुरक्षा अपडेट, क्लाउड ब्याकअप र प्राविधिक सहयोग।'
        },
        {
          id: 'photo',
          tag: '०६ / फोटोग्राफी',
          title: 'व्यावसायिक र प्रोडक्ट फोटोग्राफी',
          desc: 'नेपाल र टोकियोमा उच्च गुणस्तरको ब्रान्ड, उत्पादन र कर्पोरेट फोटोग्राफी।'
        }
      ]
    },
    services: {
      eyebrow: 'हाम्रा सेवाहरू',
      title: 'हामी तपाईंको व्यवसायलाई अघि बढ्न र सफल हुन मद्दत गर्छौं',
      subtitle:
        'तपाईंको लक्ष्य अनुसार तयार पारिएका सम्पूर्ण डिजिटल समाधानहरू—आकर्षक डिजाइन र उच्च नतिजाको साथ।',
      inquireBtn: 'सेवा सोधपुछ',
      items: [
        {
          num: '०१',
          key: 'Web Services',
          title: 'वेब सेवाहरू (Web Services)',
          desc: 'मोबाइल र डेस्कटपमा छिटो चल्ने आधुनिक React वेबसाइट, ल्यान्डिङ पेज र वेब एप्लिकेसन।'
        },
        {
          num: '०२',
          key: 'Media Services',
          title: 'मिडिया सेवाहरू (Media Services)',
          desc: 'व्यावसायिक भिडियो सम्पादन, विज्ञापन रिल्स र रचनात्मक मल्टिमिडिया उत्पादन।'
        },
        {
          num: '०३',
          key: 'Marketing Services',
          title: 'मार्केटिङ सेवाहरू (Marketing)',
          desc: 'प्राविधिक SEO, गुगल तथा सोसल मिडिया विज्ञापन र लक्षित डिजिटल अभियान।'
        },
        {
          num: '०४',
          key: 'Graphic Designing',
          title: 'ग्राफिक डिजाइनिङ (Graphic Design)',
          desc: 'मौलिक लोगो, ब्रान्ड पहिचान, ब्रोसर र आकर्षक सोसल मिडिया पोस्ट डिजाइन।'
        },
        {
          num: '०५',
          key: 'System Maintenance',
          title: 'सिस्टम मर्मतसम्भार (Maintenance)',
          desc: 'वेबसाइटको नियमित हेरचाह, SSL सुरक्षा, क्लाउड ब्याकअप र गति सुधार।'
        },
        {
          num: '०६',
          key: 'Photography',
          title: 'फोटोग्राफी (Photography)',
          desc: 'व्यावसायिक ब्रान्ड, उत्पादन, कर्पोरेट पोर्ट्रेट र कार्यक्रम फोटोग्राफी।'
        }
      ]
    },
    works: {
      eyebrow: 'छनोट गरिएका कार्यहरू',
      title: 'हाम्रा हालैका परियोजना र सिर्जनाहरू',
      subtitle:
        'नेपाल र जापानका व्यवसायहरूका लागि तयार पारिएका वेबसाइट, ई-कमर्स र ब्रान्डिङ परियोजनाहरूको झलक।',
      viewSimilarBtn: 'यस्तै परियोजना बनाउनुहोस्',
      items: [
        {
          id: 'work-1',
          category: 'ई-कमर्स र वेब एप',
          location: 'टोकियो, जापान',
          title: 'टोकियो लक्जरी वाच बुटिक स्टोरफ्रन्ट',
          desc: 'छिटो चल्ने React स्टोरफ्रन्ट, द्विभाषिक ग्राहक सोधपुछ प्रणाली र स्टुडियो म्याक्रो फोटोग्राफी।'
        },
        {
          id: 'work-2',
          category: 'फुल-स्ट्याक ई-कमर्स',
          location: 'नेपाल र जापान',
          title: 'क्रस-बोर्डर एसियन ग्रोसरी प्लेटफर्म',
          desc: 'लाइभ स्टक व्यवस्थापन, अर्डर ट्र्याकिङ र मोबाइल-मैत्री चेकआउटसहितको अनलाइन स्टोर।'
        },
        {
          id: 'work-3',
          category: 'रेस्टुरेन्ट र लोकल SEO',
          location: 'सिन्जुकु, टोकियो',
          title: 'हिमालयन डाइनिङ र क्याफे डिजिटल वेबसाइट',
          desc: 'तीन भाषाको मेनु प्रदर्शनी, टेबल बुकिङ र गुगल म्याप SEO अप्टिमाइजेसन।'
        },
        {
          id: 'work-4',
          category: 'मिडिया र सूचना पोर्टल',
          location: 'धादिङ र काठमाडौं',
          title: 'नेपाल–जापान जीवनशैली र करियर गाइड',
          desc: 'जापान बसाइका उपयोगी जानकारी, यात्रा गाइड र SEO लेखहरू समेटिएको छिटो न्युज पोर्टल।'
        }
      ]
    },
    ceo: {
      eyebrow: 'नेतृत्व र दृष्टिकोण',
      title: 'हाम्रो प्रमुख कार्यकारी अधिकृत (CEO) को सन्देश',
      salutation: 'आदरणीय साझेदार, उद्यमी तथा मित्रहरू,',
      paragraphs: [
        'nepalpathmedia स्थापना गर्दा हाम्रो लक्ष्य अत्यन्त स्पष्ट थियो—विश्वस्तरीय डिजिटल प्रविधि र डिजाइन महँगो शुल्कमा मात्र सीमित हुनुहुँदैन। टोकियोको व्यस्त बजारमा रहेको व्यवसाय होस् वा नेपालमा उदाउँदै गरेको नयाँ उद्यम, हरेक व्यवसायले छिटो, विश्वसनीय र प्रभावकारी डिजिटल पहिचान पाउनुपर्छ।',
        'धादिङ, नेपालस्थित हाम्रो प्राविधिक तथा सिर्जनात्मक केन्द्र र टोकियो, जापानस्थित ग्राहक रणनीति कार्यालयलाई जोडेर हामीले दुवै देशको उत्कृष्ट विशेषता एकै ठाउँमा ल्याएका छौं: जापानी अनुशासन, सूक्ष्म गुणस्तर र समयपालनासँगै नेपाली सिर्जनशीलता, समर्पण र सुलभ लागत।',
        'हामी केवल वेबसाइट वा विज्ञापन मात्र बनाउँदैनौं—पारदर्शी मूल्य, स्पष्ट संवाद र गुणस्तरमा शून्य सम्झौताका साथ तपाईंको व्यवसायको दीर्घकालीन प्राविधिक साझेदार बनेर अघि बढ्छौं।'
      ],
      signatureName: 'संस्थापक तथा प्रमुख कार्यकारी अधिकृत (CEO)',
      signatureRole: 'nepalpathmedia • धादिङ, नेपाल र टोकियो, जापान',
      pillars: [
        {
          title: 'पारदर्शी र सुलभ मूल्य',
          desc: 'कुनै लुकेको शुल्क बिना, तपाईंको लगानीले प्रत्यक्ष व्यावसायिक नतिजा दिने गरी स्पष्ट योजना।'
        },
        {
          title: 'जापानी गुणस्तर र नेपाली दक्षता',
          desc: 'सूक्ष्म परीक्षण र दुई देशको समय समन्वयमार्फत छिटो र भरपर्दो कार्यसम्पादन।'
        },
        {
          title: 'दीर्घकालीन प्राविधिक साझेदारी',
          desc: 'वेबसाइट सार्वजनिक भएपछि पनि निरन्तर SEO सुधार र २४/७ प्राविधिक सहयोग।'
        }
      ],
      stats: [
        { value: '२+', label: 'कार्यालयहरू (नेपाल र जापान)' },
        { value: '७+', label: 'वर्षको अनुभव' },
        { value: '५०+', label: 'सम्पन्न परियोजनाहरू' },
        { value: '१०+', label: 'दीर्घकालीन साझेदार' }
      ]
    },
    process: {
      eyebrow: 'हाम्रो कार्यशैली',
      title: 'विचारदेखि कार्यान्वयनसम्म, सरल र प्रभावकारी समाधान।',
      steps: [
        {
          num: '०१',
          title: 'परामर्श र योजना',
          desc: 'तपाईंको व्यावसायिक लक्ष्य बुझेर स्पष्ट डिजिटल रणनीति र कार्ययोजना तयार पार्छौं।'
        },
        {
          num: '०२',
          title: 'रणनीति र डिजाइन',
          desc: 'बहुभाषिक SEO संरचना र आकर्षक मिनिमल UI डिजाइन तयार गर्छौं।'
        },
        {
          num: '०३',
          title: 'विकास र निर्माण',
          desc: 'आधुनिक प्रविधिको प्रयोग गरी छिटो र सुरक्षित वेबसाइट निर्माण गर्छौं।'
        },
        {
          num: '०४',
          title: 'सार्वजनिक र SEO वृद्धि',
          desc: 'वेबसाइट लन्च, गुगल इन्डेक्सिङ र निरन्तर मर्मतसम्भारमार्फत व्यवसाय बढाउँछौं।'
        }
      ]
    },
    pricing: {
      eyebrow: 'मूल्य योजनाहरू',
      title: 'तपाईंको व्यवसायका लागि उपयुक्त योजना छान्नुहोस्',
      popularBadge: 'सबैभन्दा लोकप्रिय',
      selectBtn: 'यो योजना छान्नुहोस्',
      plans: [
        {
          id: 'Starter Plan',
          name: 'स्टार्टर योजना (Starter)',
          tagline: 'नयाँ स्टार्टअप, क्याफे र व्यक्तिगत ब्रान्डका लागि उपयुक्त।',
          price: 'रु. ४,९९९',
          period: '/ सुरुवाती',
          featured: false,
          features: [
            'आधुनिक सिंगल-पेज रेस्पोन्सिभ वेबसाइट',
            'आधारभूत SEO र स्पीड अप्टिमाइजेसन',
            'सिधा इमेल फर्वार्डिङ सम्पर्क फारम',
            '१ भाषा सेटअप (नेपाली / अंग्रेजी / जापानी)',
            '३० दिनको निःशुल्क प्राविधिक सहयोग'
          ]
        },
        {
          id: 'Custom Enterprise',
          name: 'कस्टम योजना (Custom)',
          tagline: 'तपाईंको व्यवसायको आवश्यकता अनुसार तयार पारिने विशेष प्याकेज।',
          price: 'Custom',
          period: '/ आवश्यकता अनुसार',
          featured: true,
          features: [
            'फुल-स्ट्याक वेब र ई-कमर्स प्रणाली',
            'व्यावसायिक भिडियो र फोटो सुट',
            'समर्पित SEO र डिजिटल विज्ञापन व्यवस्थापन',
            'कस्टम API र क्लाउड पूर्वाधार',
            'समर्पित प्रोजेक्ट म्यानेजर (नेपाल/जापान)'
          ]
        },
        {
          id: 'Business Plan',
          name: 'बिजनेस योजना (Business)',
          tagline: 'SEO ब्लग र तीन भाषाको सुविधासहितको पूर्ण व्यावसायिक प्याकेज।',
          price: 'रु. ९,९९९',
          period: '/ सुरुवाती',
          featured: false,
          features: [
            'कस्टम React सिंगल-पेज वेब एप्लिकेसन',
            'SEO ब्लग प्रणाली र मेटा अप्टिमाइजेसन',
            'तीन भाषा समर्थन (नेपाली / जापानी / अंग्रेजी)',
            'ब्रान्ड लोगो र सोसल मिडिया ग्राफिक किट',
            '२४/७ प्राथमिकता सिस्टम मर्मतसम्भार'
          ]
        }
      ]
    },
    blog: {
      eyebrow: 'SEO ब्लग र अपडेटहरू',
      title: 'हाम्रा अनुभव र नवीनतम अपडेटहरू',
      subtitle:
        'वेब प्रविधि, नेपाल-जापान डिजिटल सहकार्य, र गुगल SEO सुधार सम्बन्धी उपयोगी लेखहरू।',
      allCategories: 'सबै',
      readMore: 'पूरा लेख पढ्नुहोस्',
      newPostBtn: 'नयाँ SEO लेख',
      seoReadyBadge: 'SEO अनुकूलित',
      posts: [
        {
          id: 1,
          category: 'Web & SEO',
          date: '२० नोभेम्बर २०२६',
          readTime: '४ मिनेट पढाइ',
          title: 'सिंगल-पेज React वेबसाइटले २०२६ मा कसरी वेबसाइटको गति र SEO बढाउँछ?',
          slug: 'single-page-react-websites-seo-speed-2026',
          metaDesc:
            'आधुनिक सिंगल-पेज React वेबसाइटले पेज लोड हुने समय घटाएर प्रयोगकर्ताको अनुभव र गुगल SEO रैंकिङ कसरी सुधार गर्छ जान्नुहोस्।',
          excerpt:
            'पुरानो मल्टि-पेज वेबसाइटलाई आधुनिक React सिंगल-पेज संरचनामा रूपान्तरण गर्दा वेबसाइट छिटो खुल्छ र SEO ब्लग मार्फत गुगलमा शीर्ष स्थान हासिल गर्न सकिन्छ।',
          content: [
            'आजका प्रयोगकर्ताहरू वेबसाइट तुरुन्तै खुलेको चाहन्छन्। हरेक क्लिकमा नयाँ पेज लोड हुँदा मोबाइल प्रयोगकर्ताहरू छिट्टै बाहिरिने सम्भावना हुन्छ।',
            'सिंगल-पेज एप्लिकेसन (SPA) र समर्पित SEO ब्लग प्रणालीको संयोजनले प्रयोगकर्तालाई सहज अनुभव दिन्छ भने गुगल सर्च इन्जिनलाई नियमित नयाँ सामग्री प्रदान गर्दछ।',
            'nepalpathmedia ले हरेक वेबसाइटमा आधुनिक संरचना, मेटा ट्याग र बहुभाषिक सुविधा समावेश गर्दछ।'
          ]
        },
        {
          id: 2,
          category: 'Cross-Border',
          date: '८ नोभेम्बर २०२६',
          readTime: '५ मिनेट पढाइ',
          title: 'नेपाल र जापान जोड्ने बहुभाषिक डिजिटल अनुभवको निर्माण',
          slug: 'bridging-nepal-japan-multilingual-web-design',
          metaDesc:
            'अंग्रेजी, जापानी र नेपाली भाषामा विश्वसनीय वेबसाइट निर्माण गर्ने उत्कृष्ट तरिकाहरू।',
          excerpt:
            'देवनागरी र जापानी लिपिको स्पष्ट पठनीयतादेखि सांस्कृतिक रूपमा सुहाउँदो डिजाइनसम्म, सही स्थानीयकरणले ग्राहकको विश्वास जित्छ।',
          content: [
            'नेपाल र जापानबीच व्यवसाय गर्ने संस्थाहरूका लागि जापानी सरलता र आत्मीय प्रस्तुतिको सन्तुलन अत्यन्त महत्त्वपूर्ण हुन्छ।',
            'एउटै क्लिकमा भाषा परिवर्तन गर्न सकिने सुविधाले अन्तर्राष्ट्रिय ग्राहकहरूलाई सहज महसुस गराउँछ।',
            'हाम्रो टोकियो र धादिङ टोलीले तीनवटै भाषामा शुद्ध र प्रभावकारी सामग्री तयार पार्दछ।'
          ]
        },
        {
          id: 3,
          category: 'Branding',
          date: '२४ अक्टोबर २०२६',
          readTime: '३ मिनेट पढाइ',
          title: 'मिनिमल पहिचान: वाइन रेड र सफ्ट ब्लू रंगले कसरी ब्रान्ड विश्वास बढाउँछ?',
          slug: 'minimalist-visual-identity-wine-red-soft-blue',
          metaDesc:
            'आधुनिक व्यवसायका लागि वाइन रेड र सफ्ट ब्लू रंग संयोजनको मनोवैज्ञानिक प्रभाव।',
          excerpt:
            'चम्किलो बैजनी रंगको सट्टा परिष्कृत वाइन रेड र शान्त सफ्ट ब्लू प्रयोग गर्दा वेबसाइट व्यावसायिक, स्पष्ट र विश्वसनीय देखिन्छ।',
          content: [
            'वेबसाइट खोलेको पहिलो तीन सेकेन्डमै रंगको संयोजनले ब्रान्डको स्तर निर्धारण गर्दछ। वाइन रेडले परिपक्वता र गुणस्तर झल्काउँछ।',
            'सफ्ट ब्लू र सफा सेतो पृष्ठभूमिसँगको संयोजनले आँखालाई शीतलता दिन्छ र मुख्य सन्देश स्पष्ट पार्छ।'
          ]
        }
      ]
    },
    contact: {
      eyebrow: 'सम्पर्क गर्नुहोस्',
      title: 'अहिले नै सेवा बुक गर्नुहोस्',
      subtitle:
        'तपाईंको परियोजनाको विवरण पठाउनुहोस्। नेपाल र जापानस्थित हाम्रो टोलीले छिट्टै सम्पर्क गर्नेछ।',
      nameLabel: 'पुरा नाम',
      namePlaceholder: 'उदाहरण: आरभ शर्मा / Kenji Takahashi',
      emailLabel: 'इमेल ठेगाना',
      emailPlaceholder: 'you@company.com',
      phoneLabel: 'फोन / LINE / WhatsApp',
      phonePlaceholder: '+977 98... वा +81 070-...',
      serviceLabel: 'सेवा वा योजना छान्नुहोस्',
      messageLabel: 'परियोजना विवरण',
      messagePlaceholder: 'तपाईंको वेबसाइट, समयसीमा वा आवश्यकता बारे लेख्नुहोस्...',
      submitBtn: 'सन्देश पठाउनुहोस्',
      sendingBtn: 'पठाउँदै...',
      successTitle: 'तपाईंको सन्देश सफलतापूर्वक पठाइयो।',
      successDesc:
        'nepalpathmedia लाई सम्पर्क गर्नुभएकोमा धन्यवाद। हाम्रो टोलीले तपाईंको विवरण समीक्षा गरी छिट्टै सम्पर्क गर्नेछ।',
      errorMsg: 'माफ गर्नुहोस्, तपाईंको सन्देश पठाउन सकिएन। विवरण जाँच गरी फेरि प्रयास गर्नुहोस्।',
      sendAnother: 'अर्को सन्देश पठाउनुहोस्'
    },
    footer: {
      aboutTitle: 'nepalpathmedia बारे',
      aboutDesc:
        'हामी कुनै सम्झौता बिना सुलभ मूल्यमा शक्तिशाली डिजिटल पहिचान निर्माण गर्न समर्पित छौं। डिजाइनदेखि कार्यान्वयनसम्म, नेपाल र जापानबाट तपाईंको व्यवसायलाई अघि बढाउँछौं।',
      companyRegLabel: 'कम्पनी दर्ता नं.',
      companyRegValue: 'OCR Nepal Reg. No. 345678/081/082',
      phoneLabel: 'फोन नम्बर',
      emailLabel: 'इमेल ठेगाना',
      officeLabel: 'कार्यालय ठेगाना',
      usefulLinks: 'द्रुत लिङ्कहरू',
      servicesLinks: 'मुख्य सेवाहरू',
      replayLoader: 'टेक्स्ट लोडर पुन: हेर्नुहोस्',
      returnTop: 'माथि जानुहोस्',
      rights: 'प्रतिलिपि अधिकार © २०२६ nepalpathmedia। सर्वाधिकार सुरक्षित।'
    }
  }
};

// ============================================================================
// 2. TEXT-ONLY BRAND WORDMARK COMPONENT (NO GRAPHIC / SVG LOGO)
// ============================================================================
const BrandWordmark = ({ size = 'md', lightText = false }) => {
  const sizeClasses =
    size === 'lg'
      ? 'text-3xl sm:text-4xl'
      : size === 'sm'
      ? 'text-base'
      : 'text-lg sm:text-xl';

  return (
    <div className="inline-flex flex-col leading-none select-none min-w-0">
      <span
        className={`font-extrabold tracking-tight ${sizeClasses} ${
          lightText ? 'text-white' : 'text-[#1C1E26]'
        }`}
      >
        nepal<span className="text-[#722F37]">path</span>
        <span className={lightText ? 'text-[#A7C7E7]' : 'text-[#5A7FA3]'}>media</span>
      </span>
    </div>
  );
};

// ============================================================================
// 3. TEXT-ONLY ANIMATED PAGE LOADER (NO LOGO ICON REQUIRED)
// ============================================================================
const PageLoader = ({ visible, onFinish }) => {
  const [progress, setProgress] = useState(0);
  const brandChars = 'nepalpathmedia'.split('');

  useEffect(() => {
    if (!visible) {
      setProgress(0);
      return;
    }
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 50);

    const timer = setTimeout(() => {
      onFinish();
    }, 1350);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [visible, onFinish]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFFFF] px-4 transition-opacity duration-500 ${
        progress >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="absolute w-64 h-64 rounded-full bg-[#A7C7E7]/25 blur-3xl -translate-x-12 -translate-y-10 pointer-events-none" />
      <div className="absolute w-60 h-60 rounded-full bg-[#722F37]/10 blur-3xl translate-x-12 translate-y-10 pointer-events-none" />

      <div className="relative flex flex-col items-center gap-5 text-center max-w-full">
        <div
          className="flex items-center justify-center flex-wrap text-3xl sm:text-5xl font-extrabold tracking-tight"
          aria-label="nepalpathmedia"
        >
          {brandChars.map((char, index) => {
            const isPath = index >= 5 && index <= 8;
            const isMedia = index >= 9;
            return (
              <span
                key={index}
                style={{ animationDelay: `${index * 45}ms` }}
                className={`inline-block loader-letter-reveal ${
                  isPath
                    ? 'text-[#722F37]'
                    : isMedia
                    ? 'text-[#5A7FA3]'
                    : 'text-[#1C1E26]'
                }`}
              >
                {char}
              </span>
            );
          })}
        </div>

        <div className="w-48 sm:w-60 h-1 bg-[#E2ECF5] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#7AA2C4] via-[#722F37] to-[#7AA2C4] transition-all duration-150 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#5A6275]">
          Nepal • Japan — {progress}%
        </p>
      </div>
    </div>
  );
};

// ============================================================================
// 4. HERO ANIMATED SERVICE ILLUSTRATION SVGs (WINE RED & SOFT BLUE)
// ============================================================================
const ServiceIllustrationArtwork = ({ serviceId }) => {
  switch (serviceId) {
    case 'web':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-full" fill="none">
          <rect x="34" y="24" width="292" height="196" rx="18" fill="#FFFFFF" stroke="#D5E3F0" strokeWidth="2" />
          <path d="M35 42C35 32.6 42.6 25 52 25H308C317.4 25 325 32.6 325 42V54H35V42Z" fill="#F4F8FB" />
          <circle cx="52" cy="39.5" r="4" fill="#722F37" />
          <circle cx="65" cy="39.5" r="4" fill="#7AA2C4" />
          <circle cx="78" cy="39.5" r="4" fill="#CBD9E6" />
          <rect x="115" y="34" width="130" height="11" rx="5.5" fill="#E2ECF5" />

          <rect x="54" y="70" width="138" height="78" rx="10" fill="#F4F8FB" stroke="#A7C7E7" strokeWidth="1.5" />
          <rect x="66" y="84" width="76" height="8" rx="4" fill="#722F37" />
          <rect x="66" y="99" width="108" height="6" rx="3" fill="#7AA2C4" opacity="0.65" />
          <rect x="66" y="111" width="90" height="6" rx="3" fill="#7AA2C4" opacity="0.45" />
          <rect x="66" y="126" width="52" height="14" rx="7" fill="#722F37" />

          <g className="animate-float-slow">
            <rect x="206" y="70" width="102" height="92" rx="12" fill="#722F37" />
            <text x="220" y="96" fill="#A7C7E7" fontSize="11" fontFamily="monospace" fontWeight="bold">
              {'<React />'}
            </text>
            <rect x="220" y="108" width="64" height="5" rx="2.5" fill="#FFFFFF" opacity="0.85" />
            <rect x="220" y="120" width="48" height="5" rx="2.5" fill="#A7C7E7" opacity="0.85" />
            <rect x="220" y="132" width="70" height="5" rx="2.5" fill="#FFFFFF" opacity="0.55" />
            <circle cx="288" cy="146" r="6" fill="#A7C7E7" />
          </g>

          <rect x="54" y="164" width="72" height="38" rx="8" fill="#F4F8FB" stroke="#E2ECF5" />
          <text x="68" y="187" fill="#722F37" fontSize="12" fontWeight="bold">99.9%</text>
          <rect x="136" y="164" width="72" height="38" rx="8" fill="#F4F8FB" stroke="#E2ECF5" />
          <text x="150" y="187" fill="#4A7399" fontSize="12" fontWeight="bold">SEO+</text>
        </svg>
      );

    case 'media':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-full" fill="none">
          <rect x="40" y="26" width="280" height="192" rx="18" fill="#FFFFFF" stroke="#D5E3F0" strokeWidth="2" />
          <rect x="58" y="44" width="244" height="114" rx="12" fill="#F4F8FB" stroke="#A7C7E7" strokeWidth="1.5" />
          <path d="M58 134C108 112 146 148 196 126C236 108 268 122 302 114V158H58V134Z" fill="#A7C7E7" opacity="0.35" />
          <g className="animate-float-slow">
            <circle cx="180" cy="101" r="24" fill="#722F37" />
            <path d="M175 91L191 101L175 111V91Z" fill="#FFFFFF" />
          </g>
          <rect x="72" y="56" width="54" height="18" rx="9" fill="#FFFFFF" stroke="#E2ECF5" />
          <circle cx="84" cy="65" r="3.5" fill="#722F37" className="animate-ping" />
          <text x="93" y="69" fill="#1C1E26" fontSize="9" fontWeight="bold">4K REC</text>

          <rect x="58" y="172" width="244" height="30" rx="8" fill="#F4F8FB" />
          <rect x="70" y="184" width="140" height="6" rx="3" fill="#722F37" />
          <rect x="210" y="184" width="80" height="6" rx="3" fill="#CBD9E6" />
          <circle cx="210" cy="187" r="6" fill="#7AA2C4" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );

    case 'marketing':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-full" fill="none">
          <rect x="40" y="26" width="280" height="192" rx="18" fill="#FFFFFF" stroke="#D5E3F0" strokeWidth="2" />
          <line x1="68" y1="68" x2="292" y2="68" stroke="#E2ECF5" strokeDasharray="4 4" />
          <line x1="68" y1="108" x2="292" y2="108" stroke="#E2ECF5" strokeDasharray="4 4" />
          <line x1="68" y1="148" x2="292" y2="148" stroke="#E2ECF5" strokeDasharray="4 4" />

          <rect x="78" y="132" width="26" height="54" rx="6" fill="#A7C7E7" opacity="0.6" />
          <rect x="122" y="114" width="26" height="72" rx="6" fill="#A7C7E7" opacity="0.85" />
          <rect x="166" y="96" width="26" height="90" rx="6" fill="#7AA2C4" />
          <rect x="210" y="76" width="26" height="110" rx="6" fill="#722F37" opacity="0.85" />
          <rect x="254" y="54" width="26" height="132" rx="6" fill="#722F37" />

          <path
            d="M91 124L135 106L179 88L223 68L267 46"
            stroke="#1C1E26"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <g className="animate-float-slow">
            <rect x="68" y="42" width="96" height="28" rx="14" fill="#F4F8FB" stroke="#7AA2C4" strokeWidth="1.5" />
            <text x="82" y="60" fill="#722F37" fontSize="11" fontWeight="bold">+240% ROI</text>
          </g>
        </svg>
      );

    case 'graphic':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-full" fill="none">
          <rect x="40" y="26" width="280" height="192" rx="18" fill="#FFFFFF" stroke="#D5E3F0" strokeWidth="2" />
          <rect x="66" y="46" width="154" height="152" rx="12" fill="#F4F8FB" stroke="#A7C7E7" strokeDasharray="5 4" />
          <circle cx="132" cy="112" r="36" fill="#A7C7E7" opacity="0.55" />
          <path d="M114 146L146 86L178 146H114Z" fill="#722F37" opacity="0.9" />
          <line x1="96" y1="86" x2="196" y2="86" stroke="#722F37" strokeWidth="1.5" />
          <rect x="92" y="82" width="8" height="8" fill="#FFFFFF" stroke="#722F37" strokeWidth="2" />
          <rect x="192" y="82" width="8" height="8" fill="#FFFFFF" stroke="#722F37" strokeWidth="2" />

          <g className="animate-float-slow">
            <rect x="234" y="48" width="64" height="44" rx="10" fill="#722F37" />
            <text x="243" y="82" fill="#FFFFFF" fontSize="8" fontFamily="monospace">#722F37</text>

            <rect x="234" y="102" width="64" height="44" rx="10" fill="#7AA2C4" />
            <text x="243" y="136" fill="#FFFFFF" fontSize="8" fontFamily="monospace">#7AA2C4</text>

            <rect x="234" y="156" width="64" height="42" rx="10" fill="#F4F8FB" stroke="#CBD9E6" />
            <text x="243" y="182" fill="#1C1E26" fontSize="8" fontFamily="monospace">#F4F8FB</text>
          </g>
        </svg>
      );

    case 'system':
      return (
        <svg viewBox="0 0 360 250" className="w-full h-full" fill="none">
          <rect x="40" y="26" width="280" height="192" rx="18" fill="#FFFFFF" stroke="#D5E3F0" strokeWidth="2" />
          <rect x="68" y="52" width="144" height="40" rx="10" fill="#F4F8FB" stroke="#A7C7E7" strokeWidth="1.5" />
          <circle cx="88" cy="72" r="5" fill="#7AA2C4" />
          <rect x="104" y="68" width="70" height="8" rx="4" fill="#CBD9E6" />

          <rect x="68" y="104" width="144" height="40" rx="10" fill="#F4F8FB" stroke="#A7C7E7" strokeWidth="1.5" />
          <circle cx="88" cy="124" r="5" fill="#722F37" />
          <rect x="104" y="120" width="82" height="8" rx="4" fill="#CBD9E6" />

          <rect x="68" y="156" width="144" height="40" rx="10" fill="#F4F8FB" stroke="#A7C7E7" strokeWidth="1.5" />
          <circle cx="88" cy="176" r="5" fill="#7AA2C4" />
          <rect x="104" y="172" width="62" height="8" rx="4" fill="#CBD9E6" />

          <g className="animate-float-slow">
            <path
              d="M262 66L294 78V110C294 134 280 152 262 160C244 152 230 134 230 110V78L262 66Z"
              fill="#722F37"
            />
            <path
              d="M251 112L259 120L275 102"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 'photo':
    default:
      return (
        <svg viewBox="0 0 360 250" className="w-full h-full" fill="none">
          <rect x="40" y="26" width="280" height="192" rx="18" fill="#FFFFFF" stroke="#D5E3F0" strokeWidth="2" />
          <rect x="86" y="68" width="188" height="122" rx="18" fill="#F4F8FB" stroke="#7AA2C4" strokeWidth="2" />
          <rect x="148" y="54" width="64" height="16" rx="6" fill="#722F37" />
          <circle cx="114" cy="88" r="6" fill="#722F37" />

          <g className="animate-float-slow">
            <circle cx="180" cy="130" r="42" fill="#FFFFFF" stroke="#722F37" strokeWidth="4" />
            <circle cx="180" cy="130" r="28" fill="#A7C7E7" fillOpacity="0.35" stroke="#7AA2C4" strokeWidth="2" />
            <circle cx="180" cy="130" r="14" fill="#722F37" />
            <circle cx="186" cy="124" r="4" fill="#FFFFFF" opacity="0.85" />
          </g>
        </svg>
      );
  }
};

// ============================================================================
// 5. SCROLL REVEAL WRAPPER COMPONENT
// ============================================================================
const RevealSection = ({ children, className = '', delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
};

// ============================================================================
// 6. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Language State: 'en' | 'ja' | 'ne'
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang];

  // Page Loader State
  const [loading, setLoading] = useState(true);

  // Mobile Menu State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Active Section Tracking
  const [activeSection, setActiveSection] = useState('home');

  // Hero Service Illustration Carousel State
  const [activeSlide, setActiveSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  // Selected Works Portfolio Carousel State
  const [activeWorkSlide, setActiveWorkSlide] = useState(0);
  const [worksPaused, setWorksPaused] = useState(false);
  const worksTouchX = useRef(null);
  const stepWork = (dir) =>
    setActiveWorkSlide((prev) => (prev + dir + t.works.items.length) % t.works.items.length);

  // Blog State (carousel + full reader modal). Posts are managed in code only;
  // visitors cannot add posts.
  const [selectedBlogCategory, setSelectedBlogCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState(null);
  const [activeBlogIdx, setActiveBlogIdx] = useState(0);
  const blogTrackRef = useRef(null);

  // Inquiry Form State
  const [formData, setFormData] = useState({ ...EMPTY_FORM });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  // Auto-advance Hero Service Illustration Carousel
  useEffect(() => {
    if (carouselPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % t.hero.slides.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [carouselPaused, t.hero.slides.length]);

  // Auto-advance Selected Works Portfolio Carousel
  useEffect(() => {
    if (worksPaused) return;
    const timer = setInterval(() => {
      setActiveWorkSlide((prev) => (prev + 1) % t.works.items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [worksPaused, t.works.items.length]);

  // Update HTML Document Title dynamically
  useEffect(() => {
    if (activeArticle) {
      document.title = `${activeArticle.title} | nepalpathmedia`;
    } else {
      document.title =
        lang === 'ja'
          ? 'nepalpathmedia | ネパールと日本をつなぐデジタル制作スタジオ'
          : lang === 'ne'
          ? 'nepalpathmedia | नेपाल र जापान डिजिटल सेवा'
          : 'nepalpathmedia – Affordable Digital Services | Nepal & Japan';
    }
  }, [lang, activeArticle]);

  // Track Active Scroll Section
  useEffect(() => {
    const sections = ['home', 'services', 'works', 'ceo', 'process', 'pricing', 'blog', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
          setActiveSection(sec);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll helper
  const scrollToSection = (id, prefillService = null) => {
    setMobileMenuOpen(false);
    if (prefillService) {
      setFormData((prev) => ({ ...prev, service: prefillService }));
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Combine translated built-in blog posts + user-added SEO posts
  const allBlogPosts = t.blog.posts;
  const blogCategories = ['All', 'Web & SEO', 'Cross-Border', 'Branding'];
  const filteredPosts =
    selectedBlogCategory === 'All'
      ? allBlogPosts
      : allBlogPosts.filter((p) => p.category === selectedBlogCategory);

  // Blog carousel: step size = one card + the 24px gap
  const blogStep = () => {
    const el = blogTrackRef.current;
    const first = el && el.firstElementChild;
    return first ? first.getBoundingClientRect().width + 24 : 0;
  };
  const scrollBlog = (dir) => {
    const el = blogTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * blogStep(), behavior: 'smooth' });
  };
  const handleBlogScroll = (e) => {
    const step = blogStep();
    if (!step) return;
    const idx = Math.round(e.currentTarget.scrollLeft / step);
    setActiveBlogIdx(Math.min(Math.max(idx, 0), filteredPosts.length - 1));
  };
  // Jump back to the first article whenever the category filter changes
  useEffect(() => {
    if (blogTrackRef.current) blogTrackRef.current.scrollTo({ left: 0 });
    setActiveBlogIdx(0);
  }, [selectedBlogCategory]);

  // Handle Inquiry Submission
  // Sends the form to our own serverless endpoint (/api/contact). The destination
  // mailbox and API keys live on the server only. On success we show a delivery
  // confirmation and nothing else: the submitted data is never echoed back.
  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setSubmitError(false);

    const honeypot = new FormData(e.currentTarget).get('company_website') || '';

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...formData,
          language: lang.toUpperCase(),
          website: honeypot
        })
      });
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);

      setFormData({ ...EMPTY_FORM });
      setSubmitted(true);
    } catch {
      // Keep the visitor's input so they can retry; show a generic message only.
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const serviceIcons = [Code2, Video, TrendingUp, PenTool, Server, Camera];
  const isNonLatin = lang === 'ja' || lang === 'ne';

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'services', label: t.nav.services },
    { id: 'works', label: t.nav.works },
    { id: 'ceo', label: t.nav.ceo },
    { id: 'process', label: t.nav.process },
    { id: 'pricing', label: t.nav.pricing },
    { id: 'blog', label: t.nav.blog },
    { id: 'contact', label: t.nav.contact }
  ];

  return (
    <div
      lang={lang}
      className={`min-h-screen w-full overflow-x-hidden bg-[#FFFFFF] text-[#1C1E26] selection:bg-[#722F37] selection:text-white ${
        lang === 'ne'
          ? 'font-nepali'
          : lang === 'ja'
          ? 'font-japanese'
          : 'font-sans'
      }`}
    >
      {/* Google Fonts & Script-Safe Typography Rules */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Noto+Sans+JP:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Noto+Sans+JP:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        *, *::before, *::after {
          box-sizing: border-box;
          -webkit-tap-highlight-color: transparent;
        }

        html, body {
          margin: 0;
          padding: 0;
          width: 100%;
          max-width: 100%;
          overflow-x: clip;
          -webkit-text-size-adjust: 100%;
        }

        button, input, select, textarea {
          font-family: inherit;
          -webkit-appearance: none;
          appearance: none;
        }

        .font-sans {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        .font-japanese {
          font-family: 'Noto Sans JP', 'Hiragino Kaku Gothic ProN', 'Yu Gothic', sans-serif;
          letter-spacing: 0.01em !important;
        }
        .font-nepali {
          font-family: 'Noto Sans Devanagari', sans-serif;
          letter-spacing: 0 !important;
        }

        [lang="ne"] h1, [lang="ne"] h2, [lang="ne"] h3, [lang="ne"] h4 {
          line-height: 1.48 !important;
          letter-spacing: 0 !important;
          padding-top: 0.08em;
          padding-bottom: 0.08em;
        }
        [lang="ne"] p, [lang="ne"] span, [lang="ne"] button, [lang="ne"] li, [lang="ne"] a {
          line-height: 1.82 !important;
          letter-spacing: 0 !important;
        }

        [lang="ja"] h1, [lang="ja"] h2, [lang="ja"] h3, [lang="ja"] h4 {
          line-height: 1.45 !important;
          letter-spacing: 0.01em !important;
        }
        [lang="ja"] p, [lang="ja"] span, [lang="ja"] button, [lang="ja"] li, [lang="ja"] a {
          line-height: 1.8 !important;
          letter-spacing: 0.01em !important;
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .animate-float-slow {
          animation: floatSlow 4s ease-in-out infinite;
        }

        @keyframes letterReveal {
          0% {
            opacity: 0;
            transform: translateY(14px) scale(0.92);
            filter: blur(4px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }
        .loader-letter-reveal {
          opacity: 0;
          animation: letterReveal 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* ====================================================================
          1. TEXT-ONLY ANIMATED PAGE LOADER
      ==================================================================== */}
      <PageLoader visible={loading} onFinish={() => setLoading(false)} />

      {/* ====================================================================
          2. STICKY MOBILE-FIRST RESPONSIVE NAVBAR + LANGUAGE SWITCHER
      ==================================================================== */}
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E2ECF5]">
        {(lang === 'ja' || lang === 'ne') && (
          <div className="w-full bg-[#F4F8FB] border-b border-[#D5E3F0] px-4 py-1.5 text-center">
            <p className="text-[11px] sm:text-xs font-medium text-[#722F37]">
              {lang === 'ja'
                ? '※ This is machine generated translation and there may be some error.（機械翻訳のため、一部不自然な表現が含まれる場合があります。）'
                : '※ This is machine generated translation and there may be some error. (यो मेसिनद्वारा अनुवाद गरिएको सामग्री हो र यसमा केही त्रुटि हुन सक्छ।)'}
            </p>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2 sm:gap-3">
          <button
            onClick={() => scrollToSection('home')}
            className="text-left focus:outline-none shrink-0"
            aria-label="nepalpathmedia home"
          >
            <BrandWordmark size="md" />
          </button>

          {/* Desktop Navigation Pills */}
          <nav
            aria-label="Primary Section Navigation"
            className="hidden md:flex items-center gap-0.5 lg:gap-1 bg-[#F4F8FB] p-1 rounded-full border border-[#E2ECF5] overflow-x-auto max-w-full"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-2.5 lg:px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-[#722F37] text-white shadow-xs'
                      : 'bg-white text-[#475063] hover:bg-[#722F37] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Multi-Lingual Switcher + CTA + Mobile Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="inline-flex items-center bg-[#F4F8FB] border border-[#D5E3F0] rounded-full p-0.5 sm:p-1"
              role="group"
              aria-label="Language Switcher"
            >
              <Globe className="w-3.5 h-3.5 text-[#5A7FA3] ml-1.5 mr-1 hidden lg:inline shrink-0" />
              {[
                { code: 'en', short: 'EN', full: 'EN' },
                { code: 'ja', short: '日', full: '日本語' },
                { code: 'ne', short: 'ने', full: 'नेपाली' }
              ].map((option) => (
                <button
                  key={option.code}
                  onClick={() => setLang(option.code)}
                  className={`px-2 sm:px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all ${
                    lang === option.code
                      ? 'bg-[#7AA2C4] text-white shadow-2xs'
                      : 'bg-white text-[#475063] hover:bg-[#722F37] hover:text-white'
                  }`}
                >
                  <span className="sm:hidden">{option.short}</span>
                  <span className="hidden sm:inline">{option.full}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => scrollToSection('contact')}
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#722F37] hover:bg-[#5A1A22] text-white text-xs font-medium whitespace-nowrap transition-all shadow-xs"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl border border-[#E2ECF5] bg-[#F4F8FB] text-[#1C1E26] hover:text-[#722F37] active:scale-95 transition-transform"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Always-Accessible Horizontal Section Strip on Mobile Screens */}
        <nav
          aria-label="Mobile Section Links"
          className="md:hidden flex items-center gap-1.5 px-4 py-2 bg-[#F4F8FB]/90 border-t border-[#E2ECF5] overflow-x-auto no-scrollbar"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#722F37] text-white'
                    : 'bg-white text-[#475063] border border-[#E2ECF5] hover:bg-[#722F37] hover:text-white hover:border-[#722F37]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Collapsible Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#E2ECF5] px-4 pt-3 pb-6 space-y-2 shadow-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-[#722F37] text-white'
                      : 'text-[#1C1E26] bg-[#F4F8FB]/70 hover:bg-[#F4F8FB]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E2ECF5] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="flex items-center justify-center gap-1.5 bg-[#F4F8FB] p-1.5 rounded-xl border border-[#D5E3F0]">
                {[
                  { code: 'en', label: 'English' },
                  { code: 'ja', label: '日本語' },
                  { code: 'ne', label: 'नेपाली' }
                ].map((opt) => (
                  <button
                    key={opt.code}
                    onClick={() => setLang(opt.code)}
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                      lang === opt.code
                        ? 'bg-[#7AA2C4] text-white'
                        : 'bg-white text-[#475063] hover:bg-[#722F37] hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#722F37] text-white text-sm font-semibold"
              >
                <span>{t.nav.cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ====================================================================
          3. HERO SECTION WITH ANIMATED "SERVICE ILLUSTRATION CAROUSEL"
      ==================================================================== */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FB] via-[#FFFFFF] to-[#FFFFFF] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-28 border-b border-[#E2ECF5]"
      >
        <div className="absolute top-0 right-0 w-[300px] sm:w-[420px] h-[300px] sm:h-[420px] bg-[#A7C7E7]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[260px] sm:w-[340px] h-[260px] sm:h-[340px] bg-[#722F37]/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 min-w-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D5E3F0] shadow-2xs max-w-full">
                <span className="w-2 h-2 rounded-full bg-[#722F37] shrink-0" />
                <span className="text-xs font-semibold text-[#475063] break-words">
                  {t.hero.badge}
                </span>
              </div>

              <h1
                className={`text-2xl sm:text-4xl lg:text-[42px] font-bold text-[#1C1E26] break-words ${
                  isNonLatin ? 'leading-snug' : 'tracking-tight leading-[1.18]'
                }`}
              >
                {t.hero.headlineStart}
                <span className="text-[#722F37] underline decoration-[#A7C7E7] decoration-4 underline-offset-8">
                  {t.hero.headlineHighlight}
                </span>
                {t.hero.headlineEnd}
              </h1>

              <p className="text-sm sm:text-lg text-[#5A6275] leading-relaxed max-w-xl break-words">
                {t.hero.subheadline}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#722F37] hover:bg-[#5A1A22] text-white font-semibold text-sm transition-all shadow-sm hover:shadow-md"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>
                <button
                  onClick={() => scrollToSection('services')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F4F8FB] text-[#1C1E26] border border-[#CBD9E6] font-semibold text-sm transition-all"
                >
                  <span>{t.hero.secondaryCta}</span>
                </button>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs font-medium text-[#5A6275]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F8FB] border border-[#E2ECF5]">
                  <MapPin className="w-3.5 h-3.5 text-[#722F37] shrink-0" />
                  <span>{t.hero.officeBadge1}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F8FB] border border-[#E2ECF5]">
                  <MapPin className="w-3.5 h-3.5 text-[#5A7FA3] shrink-0" />
                  <span>{t.hero.officeBadge2}</span>
                </span>
              </div>
            </div>

            <div
              className="lg:col-span-6 min-w-0"
              onMouseEnter={() => setCarouselPaused(true)}
              onMouseLeave={() => setCarouselPaused(false)}
            >
              <div className="relative rounded-3xl bg-[#F4F8FB] border border-[#D5E3F0] p-4 sm:p-7 shadow-sm">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#5A7FA3] min-w-0">
                    <Sparkles className="w-3.5 h-3.5 text-[#722F37] shrink-0" />
                    <span className="truncate">{t.hero.carouselLabel}</span>
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() =>
                        setActiveSlide(
                          (prev) => (prev - 1 + t.hero.slides.length) % t.hero.slides.length
                        )
                      }
                      className="p-2 rounded-full bg-white border border-[#D5E3F0] text-[#1C1E26] hover:border-[#722F37] hover:text-[#722F37] transition-colors"
                      aria-label="Previous Slide"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        setActiveSlide((prev) => (prev + 1) % t.hero.slides.length)
                      }
                      className="p-2 rounded-full bg-white border border-[#D5E3F0] text-[#1C1E26] hover:border-[#722F37] hover:text-[#722F37] transition-colors"
                      aria-label="Next Slide"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="relative h-52 sm:h-64 w-full overflow-hidden rounded-2xl">
                  {t.hero.slides.map((slide, index) => {
                    const isCurrent = index === activeSlide;
                    return (
                      <div
                        key={slide.id}
                        className={`absolute inset-0 transition-all duration-500 ease-out flex items-center justify-center ${
                          isCurrent
                            ? 'opacity-100 translate-x-0 scale-100 pointer-events-auto'
                            : 'opacity-0 translate-x-8 scale-95 pointer-events-none'
                        }`}
                      >
                        <ServiceIllustrationArtwork serviceId={slide.id} />
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 sm:mt-5 bg-white rounded-2xl p-4 sm:p-5 border border-[#E2ECF5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <span className="block text-[11px] font-bold text-[#722F37]">
                      {t.hero.slides[activeSlide].tag}
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-[#1C1E26] break-words">
                      {t.hero.slides[activeSlide].title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#5A6275] leading-relaxed break-words">
                      {t.hero.slides[activeSlide].desc}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      scrollToSection('contact', t.services.items[activeSlide]?.key || 'Web Services')
                    }
                    className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F4F8FB] hover:bg-[#722F37] text-[#722F37] hover:text-white border border-[#D5E3F0] hover:border-[#722F37] text-xs font-semibold transition-all"
                  >
                    <span>{t.services.inquireBtn}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-center gap-2">
                  {t.hero.slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === activeSlide
                          ? 'w-8 bg-[#722F37]'
                          : 'w-2 bg-[#CBD9E6] hover:bg-[#7AA2C4]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. CORE SERVICES SECTION (01 - 06)
      ==================================================================== */}
      <section id="services" className="py-16 sm:py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F4F8FB] border border-[#D5E3F0] text-xs font-semibold text-[#722F37]">
              {t.services.eyebrow}
            </span>
            <h2
              className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C1E26] break-words ${
                isNonLatin ? '' : 'tracking-tight'
              }`}
            >
              {t.services.title}
            </h2>
            <p className="text-sm sm:text-base text-[#5A6275] leading-relaxed break-words">
              {t.services.subtitle}
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {t.services.items.map((service, idx) => {
              const IconComponent = serviceIcons[idx % serviceIcons.length];
              return (
                <RevealSection key={service.num} delay={idx * 60}>
                  <div className="group h-full rounded-2xl bg-[#F4F8FB]/75 hover:bg-white border border-[#E2ECF5] hover:border-[#7AA2C4] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-white border border-[#D5E3F0] group-hover:bg-[#722F37] group-hover:border-[#722F37] flex items-center justify-center transition-colors shrink-0">
                          <IconComponent className="w-5 h-5 text-[#722F37] group-hover:text-white transition-colors" />
                        </div>
                        <span className="text-2xl sm:text-3xl font-extrabold text-[#D5E3F0] group-hover:text-[#A7C7E7] transition-colors select-none">
                          {service.num}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-[#1C1E26] mb-2.5 break-words">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#5A6275] leading-relaxed mb-6 break-words">
                        {service.desc}
                      </p>
                    </div>

                    <button
                      onClick={() => scrollToSection('contact', service.key)}
                      className="inline-flex items-center gap-1.5 self-start px-4 py-2 rounded-full bg-white border border-[#D5E3F0] text-xs font-bold text-[#722F37] hover:bg-[#722F37] hover:border-[#722F37] hover:text-white transition-colors"
                    >
                      <span>{t.services.inquireBtn}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. SELECTED WORKS PORTFOLIO CAROUSEL (PHOTO + DESCRIPTION BELOW)
      ==================================================================== */}
      <section
        id="works"
        className="py-16 sm:py-20 lg:py-28 bg-[#F4F8FB] border-t border-[#E2ECF5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="space-y-3 max-w-2xl min-w-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#D5E3F0] text-xs font-semibold text-[#722F37]">
                <Layers className="w-3.5 h-3.5 text-[#5A7FA3] shrink-0" />
                <span>{t.works.eyebrow}</span>
              </div>
              <h2
                className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C1E26] break-words ${
                  isNonLatin ? '' : 'tracking-tight'
                }`}
              >
                {t.works.title}
              </h2>
              <p className="text-sm sm:text-base text-[#5A6275] leading-relaxed break-words">
                {t.works.subtitle}
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-bold text-[#5A7FA3] mr-2">
                0{activeWorkSlide + 1} / 0{t.works.items.length}
              </span>
              <button
                onClick={() =>
                  setActiveWorkSlide(
                    (prev) => (prev - 1 + t.works.items.length) % t.works.items.length
                  )
                }
                className="p-3 rounded-full bg-white border border-[#D5E3F0] text-[#1C1E26] hover:border-[#722F37] hover:text-[#722F37] transition-colors shadow-2xs"
                aria-label="Previous Work"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() =>
                  setActiveWorkSlide((prev) => (prev + 1) % t.works.items.length)
                }
                className="p-3 rounded-full bg-white border border-[#D5E3F0] text-[#1C1E26] hover:border-[#722F37] hover:text-[#722F37] transition-colors shadow-2xs"
                aria-label="Next Work"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </RevealSection>

          {/* Selected Works Carousel: real project photo on top, simple description below.
              Swipe on touch screens, arrow keys on desktop, pauses on hover. */}
          <RevealSection delay={100}>
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label={t.works.title}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') stepWork(1);
                if (e.key === 'ArrowLeft') stepWork(-1);
              }}
              onMouseEnter={() => setWorksPaused(true)}
              onMouseLeave={() => setWorksPaused(false)}
              onTouchStart={(e) => {
                worksTouchX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (worksTouchX.current === null) return;
                const dx = e.changedTouches[0].clientX - worksTouchX.current;
                worksTouchX.current = null;
                if (Math.abs(dx) > 40) stepWork(dx < 0 ? 1 : -1);
              }}
              className="rounded-3xl bg-white border border-[#D5E3F0] overflow-hidden shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7AA2C4]"
            >
              {/* Photo Viewport */}
              <div className="relative w-full h-64 sm:h-96 lg:h-[440px] bg-[#1C1E26] overflow-hidden">
                {t.works.items.map((work, idx) => {
                  const isActive = idx === activeWorkSlide;
                  return (
                    <div
                      key={work.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-700 ease-out ${
                        isActive
                          ? 'opacity-100 scale-100 pointer-events-auto'
                          : 'opacity-0 scale-105 pointer-events-none'
                      }`}
                    >
                      <img
                        src={WORK_PHOTOS[work.id]}
                        alt={work.title}
                        className="w-full h-full object-cover"
                        loading={isActive ? 'eager' : 'lazy'}
                        decoding="async"
                        onError={(e) => {
                          if (e.currentTarget.dataset.fallback) return;
                          e.currentTarget.dataset.fallback = '1';
                          e.currentTarget.src = WORK_PLACEHOLDER;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1E26]/65 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap items-center gap-2">
                        <span className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-xs text-[#722F37] text-xs font-bold shadow-xs">
                          {work.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1C1E26]/80 backdrop-blur-xs text-white text-xs font-medium">
                          <MapPin className="w-3.5 h-3.5 text-[#A7C7E7]" />
                          <span>{work.location}</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Simple Description Below Photo */}
              <div className="p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white">
                <div className="space-y-2 max-w-3xl min-w-0">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1C1E26] break-words">
                    {t.works.items[activeWorkSlide].title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5A6275] leading-relaxed break-words">
                    {t.works.items[activeWorkSlide].desc}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
                  <button
                    onClick={() =>
                      scrollToSection(
                        'contact',
                        `Similar to: ${t.works.items[activeWorkSlide].title}`
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#722F37] hover:bg-[#5A1A22] text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>{t.works.viewSimilarBtn}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>

              {/* Thumbnail / Slide Selector Bar */}
              <div className="px-6 py-4 bg-[#F4F8FB] border-t border-[#E2ECF5] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {t.works.items.map((work, idx) => (
                    <button
                      key={work.id}
                      onClick={() => setActiveWorkSlide(idx)}
                      aria-label={work.title}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        idx === activeWorkSlide
                          ? 'w-9 bg-[#722F37]'
                          : 'w-2.5 bg-[#CBD9E6] hover:bg-[#7AA2C4]'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {t.works.items.map((work, idx) => (
                    <button
                      key={work.id}
                      onClick={() => setActiveWorkSlide(idx)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                        idx === activeWorkSlide
                          ? 'bg-[#7AA2C4] text-white'
                          : 'bg-white text-[#5A6275] hover:text-[#1C1E26] border border-[#E2ECF5]'
                      }`}
                    >
                      0{idx + 1}. {work.category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ====================================================================
          6. MESSAGE FROM OUR CEO SECTION
      ==================================================================== */}
      <section id="ceo" className="py-16 sm:py-20 lg:py-28 bg-white border-t border-[#E2ECF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-3xl mx-auto text-center mb-12 space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F4F8FB] border border-[#D5E3F0] text-xs font-semibold text-[#722F37]">
              {t.ceo.eyebrow}
            </span>
            <h2
              className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C1E26] break-words ${
                isNonLatin ? '' : 'tracking-tight'
              }`}
            >
              {t.ceo.title}
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <RevealSection className="lg:col-span-7 min-w-0">
              <div className="relative rounded-3xl bg-[#F4F8FB]/70 border border-[#D5E3F0] p-6 sm:p-10 shadow-xs">
                <div className="w-11 h-11 rounded-2xl bg-[#722F37]/10 text-[#722F37] flex items-center justify-center mb-6">
                  <Quote className="w-5 h-5" />
                </div>

                <p className="text-sm sm:text-base font-bold text-[#722F37] mb-4 break-words">
                  {t.ceo.salutation}
                </p>

                <div className="space-y-4 text-sm sm:text-base text-[#374151] leading-relaxed break-words">
                  {t.ceo.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-[#E2ECF5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-base sm:text-lg font-extrabold text-[#1C1E26] break-words">
                      {t.ceo.signatureName}
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-[#5A7FA3] mt-0.5 break-words">
                      {t.ceo.signatureRole}
                    </div>
                  </div>
                  <div className="shrink-0">
                    <BrandWordmark size="sm" />
                  </div>
                </div>
              </div>
            </RevealSection>

            <RevealSection className="lg:col-span-5 space-y-4 min-w-0" delay={120}>
              {t.ceo.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-5 sm:p-6 rounded-2xl bg-[#F4F8FB]/70 border border-[#E2ECF5] hover:border-[#7AA2C4] transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#722F37]/10 text-[#722F37] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-[#1C1E26] break-words">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#5A6275] mt-1.5 leading-relaxed break-words">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </RevealSection>
          </div>

          <RevealSection className="mt-12 sm:mt-16" delay={160}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { icon: MapPin, ...t.ceo.stats[0] },
                { icon: Award, ...t.ceo.stats[1] },
                { icon: Briefcase, ...t.ceo.stats[2] },
                { icon: Users, ...t.ceo.stats[3] }
              ].map((stat, idx) => {
                const StatIcon = stat.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#F4F8FB] border border-[#D5E3F0] p-5 sm:p-6 flex items-center gap-4 shadow-2xs min-w-0"
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        idx % 2 === 0
                          ? 'bg-[#722F37] text-white'
                          : 'bg-[#7AA2C4]/20 text-[#4A7399]'
                      }`}
                    >
                      <StatIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-2xl sm:text-3xl font-extrabold text-[#1C1E26]">
                        {stat.value}
                      </div>
                      <div className="text-xs font-medium text-[#5A6275] mt-0.5 break-words">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ====================================================================
          7. 4-STEP PROCESS SECTION
      ==================================================================== */}
      <section id="process" className="py-16 sm:py-20 lg:py-28 bg-[#F4F8FB] border-y border-[#E2ECF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#D5E3F0] text-xs font-semibold text-[#5A7FA3]">
              {t.process.eyebrow}
            </span>
            <h2
              className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C1E26] break-words ${
                isNonLatin ? '' : 'tracking-tight'
              }`}
            >
              {t.process.title}
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {t.process.steps.map((step, idx) => (
              <RevealSection key={step.num} delay={idx * 80}>
                <div className="relative h-full rounded-2xl bg-white border border-[#E2ECF5] p-6 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#722F37] text-white text-xs font-bold mb-5">
                      Step {step.num}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#1C1E26] mb-2 break-words">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A6275] leading-relaxed break-words">
                      {step.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E2ECF5] flex items-center justify-between text-[11px] font-semibold text-[#5A7FA3]">
                    <span>nepalpathmedia</span>
                    <span>{step.num} / 04</span>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          8. PRICING PLANS SECTION (NPR ONLY • CUSTOM FEATURED IN THE MIDDLE)
      ==================================================================== */}
      <section id="pricing" className="py-16 sm:py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F4F8FB] border border-[#D5E3F0] text-xs font-semibold text-[#722F37]">
              {t.pricing.eyebrow}
            </span>
            <h2
              className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C1E26] break-words ${
                isNonLatin ? '' : 'tracking-tight'
              }`}
            >
              {t.pricing.title}
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
            {t.pricing.plans.map((plan, idx) => (
              <RevealSection
                key={plan.id}
                delay={idx * 90}
                className={plan.featured ? 'order-first lg:order-none' : ''}
              >
                <div
                  className={`h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all min-w-0 ${
                    plan.featured
                      ? 'bg-[#722F37] text-white shadow-xl ring-4 ring-[#722F37]/15 lg:-translate-y-2'
                      : 'bg-[#F4F8FB]/75 text-[#1C1E26] border border-[#D5E3F0] hover:border-[#7AA2C4] hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <h3 className="text-lg sm:text-xl font-bold break-words">{plan.name}</h3>
                      {plan.featured && (
                        <span className="px-3 py-1 rounded-full bg-[#A7C7E7] text-[#1C1E26] text-[11px] font-bold">
                          {t.pricing.popularBadge}
                        </span>
                      )}
                    </div>

                    <p
                      className={`text-xs sm:text-sm leading-relaxed mb-6 break-words ${
                        plan.featured ? 'text-white/85' : 'text-[#5A6275]'
                      }`}
                    >
                      {plan.tagline}
                    </p>

                    <div className="pb-6 mb-6 border-b border-current/10 flex flex-wrap items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-extrabold">
                        {plan.price}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          plan.featured ? 'text-[#A7C7E7]' : 'text-[#5A6275]'
                        }`}
                      >
                        {plan.period}
                      </span>
                    </div>

                    <ul className="space-y-3.5 mb-8">
                      {plan.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-3 text-sm">
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              plan.featured
                                ? 'bg-[#A7C7E7] text-[#1C1E26]'
                                : 'bg-white text-[#722F37] border border-[#D5E3F0]'
                            }`}
                          >
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span
                            className={`break-words ${
                              plan.featured ? 'text-white/95' : 'text-[#374151]'
                            }`}
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => scrollToSection('contact', plan.id)}
                    className={`w-full py-3.5 px-5 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                      plan.featured
                        ? 'bg-white text-[#722F37] hover:bg-[#F4F8FB]'
                        : 'bg-white text-[#722F37] hover:bg-[#722F37] hover:text-white border border-[#D5E3F0]'
                    }`}
                  >
                    <span>{t.pricing.selectBtn}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          9. SEO BLOG & UPDATES CAROUSEL
          Scroll horizontally, use the arrows, or swipe on touch screens.
      ==================================================================== */}
      <section id="blog" className="py-16 sm:py-20 lg:py-28 bg-[#F4F8FB] border-t border-[#E2ECF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div className="space-y-2.5 max-w-2xl min-w-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#D5E3F0] text-xs font-semibold text-[#5A7FA3]">
                <BookOpen className="w-3.5 h-3.5 text-[#722F37] shrink-0" />
                <span>{t.blog.eyebrow}</span>
              </div>
              <h2
                className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C1E26] break-words ${
                  isNonLatin ? '' : 'tracking-tight'
                }`}
              >
                {t.blog.title}
              </h2>
              <p className="text-sm sm:text-base text-[#5A6275] break-words">
                {t.blog.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {blogCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedBlogCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    selectedBlogCategory === cat
                      ? 'bg-[#7AA2C4] text-white'
                      : 'bg-white text-[#5A6275] hover:text-[#1C1E26] border border-[#E2ECF5]'
                  }`}
                >
                  {cat === 'All' ? t.blog.allCategories : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Carousel controls */}
          <div className="flex items-center justify-end gap-2 mb-5">
            <span className="text-xs font-bold text-[#5A7FA3] mr-2">
              {String(activeBlogIdx + 1).padStart(2, '0')} / {String(filteredPosts.length).padStart(2, '0')}
            </span>
            <button
              onClick={() => scrollBlog(-1)}
              className="p-3 rounded-full bg-white border border-[#D5E3F0] text-[#1C1E26] hover:border-[#722F37] hover:text-[#722F37] transition-colors shadow-2xs"
              aria-label="Previous article"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollBlog(1)}
              className="p-3 rounded-full bg-white border border-[#D5E3F0] text-[#1C1E26] hover:border-[#722F37] hover:text-[#722F37] transition-colors shadow-2xs"
              aria-label="Next article"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Track: only one row of articles is ever visible; the rest scroll sideways */}
          <div
            ref={blogTrackRef}
            tabIndex={0}
            onScroll={handleBlogScroll}
            aria-label={t.blog.title}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7AA2C4] rounded-2xl"
          >
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => setActiveArticle(post)}
                className="group snap-start shrink-0 w-[85%] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] cursor-pointer rounded-2xl bg-white hover:bg-white border border-[#E2ECF5] hover:border-[#722F37]/40 p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md min-w-0"
              >
                <div>
                  <div className="rounded-xl bg-gradient-to-r from-[#722F37]/10 via-[#A7C7E7]/25 to-[#F4F8FB] p-3.5 sm:p-4 mb-5 border border-[#E2ECF5] flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-white text-[#722F37] text-[11px] font-bold">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#4A7399]">
                      <Search className="w-3 h-3 shrink-0" />
                      <span>{t.blog.seoReadyBadge}</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6275] mb-2.5">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#7AA2C4] shrink-0" />
                      <span>{post.date}</span>
                    </span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#1C1E26] group-hover:text-[#722F37] transition-colors leading-snug mb-2.5 break-words">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5A6275] leading-relaxed mb-4 break-words">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2ECF5] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-[#5A7FA3] truncate min-w-0">
                    /blog/{post.slug}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#722F37] shrink-0">
                    <span>{t.blog.readMore}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          10. INQUIRY & BOOKING FORM
          Sent server-side (/api/contact). The visitor only sees a delivery
          confirmation; the submitted data and destination mailbox are never shown.
      ==================================================================== */}
      <section
        id="contact"
        className="relative overflow-hidden py-16 sm:py-20 lg:py-28 bg-white border-t border-[#E2ECF5]"
      >
        {/* Background "nepalpathmedia" logo, bottom-right of the section */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-4 z-0"
        >
          <span className="block whitespace-nowrap text-[60px] sm:text-[96px] lg:text-[120px] leading-none font-extrabold tracking-tight opacity-[0.07]">
            <span className="text-[#1C1E26]">nepal</span>
            <span className="text-[#722F37]">path</span>
            <span className="text-[#5A7FA3]">media</span>
          </span>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F4F8FB] border border-[#D5E3F0] text-xs font-semibold text-[#722F37]">
              {t.contact.eyebrow}
            </span>
            <h2
              className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C1E26] break-words ${
                isNonLatin ? '' : 'tracking-tight'
              }`}
            >
              {t.contact.title}
            </h2>
            <p className="text-sm sm:text-base text-[#5A6275] break-words">
              {t.contact.subtitle}
            </p>
          </RevealSection>

          <RevealSection>
            <div className="rounded-3xl bg-white/85 backdrop-blur-sm border border-[#D5E3F0] p-5 sm:p-10 shadow-sm">
              {submitted ? (
                <div className="py-8 sm:py-12 flex flex-col items-center text-center gap-5">
                  <div className="w-16 h-16 rounded-full bg-[#722F37]/10 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-[#722F37]" />
                  </div>
                  <div className="space-y-2 max-w-md">
                    <h3 className="text-lg sm:text-xl font-bold text-[#1C1E26] break-words">
                      {t.contact.successTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A6275] leading-relaxed break-words">
                      {t.contact.successDesc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-semibold text-[#5A7FA3] hover:text-[#722F37] px-3 py-2"
                  >
                    {t.contact.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="relative space-y-5">
                  {/* Honeypot: hidden from people, filled in by spam bots */}
                  <input
                    type="text"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="absolute left-[-9999px] h-0 w-0 opacity-0"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-[#374151] mb-2">
                        {t.contact.nameLabel} *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={t.contact.namePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#D5E3F0] focus:border-[#722F37] focus:outline-none text-sm transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#374151] mb-2">
                        {t.contact.emailLabel} *
                      </label>
                      <input
                        type="email"
                        required
                        maxLength={254}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={t.contact.emailPlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#D5E3F0] focus:border-[#722F37] focus:outline-none text-sm transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-[#374151] mb-2">
                        {t.contact.phoneLabel}
                      </label>
                      <input
                        type="text"
                        maxLength={40}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder={t.contact.phonePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#D5E3F0] focus:border-[#722F37] focus:outline-none text-sm transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#374151] mb-2">
                        {t.contact.serviceLabel}
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#D5E3F0] focus:border-[#722F37] focus:outline-none text-sm transition-colors"
                      >
                        <option value="Web Services">01 — Web Services</option>
                        <option value="Media Services">02 — Media Services</option>
                        <option value="Marketing Services">03 — Marketing & SEO Services</option>
                        <option value="Graphic Designing">04 — Graphic Designing</option>
                        <option value="System Maintenance">05 — System Maintenance</option>
                        <option value="Photography">06 — Photography</option>
                        <option value="Starter Plan">Plan — Starter Plan (NPR 4,999)</option>
                        <option value="Custom Enterprise">Plan — Custom Solution</option>
                        <option value="Business Plan">Plan — Business Plan (NPR 9,999)</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#374151] mb-2">
                      {t.contact.messageLabel} *
                    </label>
                    <textarea
                      rows={4}
                      required
                      maxLength={5000}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#D5E3F0] focus:border-[#722F37] focus:outline-none text-sm transition-colors resize-none"
                    />
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="text-xs sm:text-sm font-semibold text-[#722F37] bg-[#F4F8FB] border border-[#D5E3F0] rounded-xl px-4 py-3"
                    >
                      {t.contact.errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-6 rounded-full bg-[#722F37] hover:bg-[#5A1A22] disabled:opacity-60 text-white font-bold text-sm transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 shrink-0" />
                    <span>{submitting ? t.contact.sendingBtn : t.contact.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ====================================================================
          11. FOOTER (COMPANY REGISTRATION NUMBER + RETURN TO TOP + CONTACTS)
      ==================================================================== */}
      <footer className="bg-[#181B22] text-white pt-14 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-12 mb-12 border-b border-white/10">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#722F37] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div className="text-xs min-w-0">
                <p className="text-[#A7C7E7] font-semibold mb-1">{t.footer.phoneLabel}</p>
                <p className="font-medium text-white">+977 9841 717812</p>
                <p className="font-medium text-white">+81 07091872520</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#7AA2C4]/25 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#A7C7E7]" />
              </div>
              <div className="text-xs min-w-0">
                <p className="text-[#A7C7E7] font-semibold mb-1">{t.footer.emailLabel}</p>
                <p className="font-medium text-white break-all">ß</p>
                <p className="font-medium text-white break-all">
                  nepalpathmediaservices@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#722F37] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="text-xs min-w-0">
                <p className="text-[#A7C7E7] font-semibold mb-1">{t.footer.officeLabel}</p>
                <p className="font-medium text-white">MO: Dhading, Nepal</p>
                <p className="font-medium text-white">RO: Tokyo, Japan</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-4 min-w-0">
              <BrandWordmark size="md" lightText={true} />
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-md break-words">
                {t.footer.aboutDesc}
              </p>

              {/* Company Registration Number Badge */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs">
                <FileCheck2 className="w-4 h-4 text-[#A7C7E7] shrink-0" />
                <div>
                  <span className="text-white/60 mr-1.5">{t.footer.companyRegLabel}:</span>
                  <span className="font-semibold text-white">{t.footer.companyRegValue}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  onClick={() => scrollToSection('home')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/5 hover:bg-[#7AA2C4] border border-white/10 text-xs font-medium text-white transition-colors"
                >
                  <ArrowUp className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.footer.returnTop}</span>
                </button>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3 min-w-0">
              <h4 className="text-sm font-bold text-white">
                {t.footer.usefulLinks}
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-white/70">
                {[
                  { id: 'home', label: t.nav.home },
                  { id: 'services', label: t.nav.services },
                  { id: 'works', label: t.nav.works },
                  { id: 'ceo', label: t.nav.ceo },
                  { id: 'pricing', label: t.nav.pricing },
                  { id: 'blog', label: t.nav.blog },
                  { id: 'contact', label: t.nav.contact }
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="hover:text-[#A7C7E7] transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3 min-w-0">
              <h4 className="text-sm font-bold text-white">
                {t.footer.servicesLinks}
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-white/70">
                {t.services.items.map((srv) => (
                  <li key={srv.num}>
                    <button
                      onClick={() => scrollToSection('contact', srv.key)}
                      className="hover:text-[#A7C7E7] transition-colors text-left break-words"
                    >
                      {srv.num}. {srv.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60 text-center sm:text-left">
            <div className="space-y-1">
              <p>{t.footer.rights}</p>
              <p className="text-[11px] text-white/45">
                {t.footer.companyRegLabel}: {t.footer.companyRegValue}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center gap-3">
                <button onClick={() => setLang('en')} className="hover:text-white">
                  English
                </button>
                <span>•</span>
                <button onClick={() => setLang('ja')} className="hover:text-white">
                  日本語
                </button>
                <span>•</span>
                <button onClick={() => setLang('ne')} className="hover:text-white">
                  नेपाली
                </button>
              </div>

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#722F37] hover:bg-[#5A1A22] text-white font-semibold border border-[#A7C7E7]/40 transition-colors"
              >
                <ArrowUp className="w-4 h-4 shrink-0" />
                <span>{t.footer.returnTop}</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          MODAL 1: FULL SEO BLOG ARTICLE READER
      ==================================================================== */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#1C1E26]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white rounded-3xl border border-[#D5E3F0] max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#E2ECF5]">
              <span className="px-3 py-1 rounded-full bg-[#F4F8FB] border border-[#D5E3F0] text-xs font-bold text-[#722F37]">
                {activeArticle.category}
              </span>
              <button
                onClick={() => setActiveArticle(null)}
                className="p-2 rounded-full bg-[#F4F8FB] hover:bg-[#722F37] text-[#1C1E26] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs text-[#5A6275] mb-2">
              {activeArticle.date} • {activeArticle.readTime}
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-[#1C1E26] leading-snug mb-5">
              {activeArticle.title}
            </h2>

            <div className="mb-6 p-4 rounded-2xl bg-[#F4F8FB] border border-[#D5E3F0] text-xs space-y-1">
              <div className="font-bold text-[#5A7FA3] uppercase tracking-wider text-[10px]">
                Google Search SEO Preview
              </div>
              <div className="text-[#1a0dab] font-semibold truncate">
                {activeArticle.title} | nepalpathmedia
              </div>
              <div className="text-[#006621] font-mono text-[11px]">
                https://nepalpathmedia.com/blog/{activeArticle.slug}
              </div>
              <p className="text-[#5A6275] leading-relaxed">{activeArticle.metaDesc}</p>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#374151] leading-relaxed">
              {activeArticle.content.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2ECF5] flex items-center justify-between">
              <button
                onClick={() => {
                  const title = activeArticle.title;
                  setActiveArticle(null);
                  scrollToSection('contact', `Blog Inquiry: ${title}`);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#722F37] text-white text-xs font-semibold hover:bg-[#5A1A22]"
              >
                <span>{t.nav.cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveArticle(null)}
                className="text-xs font-semibold text-[#5A6275] hover:text-[#1C1E26]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}