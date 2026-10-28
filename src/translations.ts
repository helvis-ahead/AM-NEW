import { Language } from './types';

export const translations = {
  nav: {
    services: { en: 'Services', lv: 'Pakalpojumi' },
    mainServices: { en: 'Core Pillars', lv: 'Galvenie Pakalpojumi' },
    googleAds: { en: 'Google Ads', lv: 'Google Ads' },
    webdev: { en: 'Website Development', lv: 'Mājaslapu Izstrāde' },
    seo: { en: 'SEO Domination', lv: 'SEO Optimizācija' },
    metaAds: { en: 'Meta Ads (FB & IG)', lv: 'Meta Ads (FB & IG)' },
    email: { en: 'Email Marketing', lv: 'E-pasti & Klaviyo' },
    content: { en: 'Video Filming & UGC', lv: 'Video Filmēšana & UGC' },
    caseStudies: { en: 'Case Studies', lv: 'Rezultāti' },
    calculator: { en: 'ROAS Calc', lv: 'Kalkulators' },
    methodology: { en: 'Engine', lv: 'Metodika' },
    audit: { en: 'Free Audit', lv: 'Audits' },
    pricing: { en: 'Pricing', lv: 'Cenas' },
    ctaAudit: { en: 'Get Free Audit', lv: 'Pieteikt Auditu' },
    bookCall: { en: 'Get Free Audit', lv: 'Pieteikt Auditu' },
    backToHome: { en: '← Back to Agency Overview', lv: '← Atpakaļ uz Galveno Lapu' },
    contactEmail: { en: 'info@aheadmedia.lv', lv: 'info@aheadmedia.lv' },
  },
  hero: {
    partnerBadge: { 
      en: 'Google Premier Growth Agency', 
      lv: 'Google Premier Izaugsmes Aģentūra' 
    },
    liveBadge: { 
      en: 'Accepting 2 new partners for Q3/Q4', 
      lv: 'Pieņemam 2 jaunus partnerus šajā ceturksnī' 
    },
    headlinePart1: { 
      en: 'The Google Growth Agency for', 
      lv: 'Google Izaugsmes Aģentūra' 
    },
    headlineHighlight: { 
      en: 'High-Scale Revenue & Profit', 
      lv: 'Maksimālai Peļņai un Apgrozījumam' 
    },
    subheadline: { 
      en: 'Ahead Media engineers elite Google Ads, conversion-focused Website Development & technical SEO for high-growth e-commerce and B2B brands across the Baltics, Nordics & Europe.', 
      lv: 'Ahead Media apvieno augstas atdeves Google Ads, pārdošanai pielāgotu mājaslapu izstrādi un tehnisko SEO ambicioziem e-komercijas un B2B uzņēmumiem Latvijā un Eiropā.' 
    },
    ctaAudit: { 
      en: 'Claim Free 30-Point Growth Audit', 
      lv: 'Pieteikt Bezmaksas Izaugsmes Auditu' 
    },
    ctaAuditSub: { 
      en: 'No fluff. Delivered within 48 hours.', 
      lv: 'Konkrēts plāns. Saņemiet 48h laikā.' 
    },
    ctaCalculator: { 
      en: 'Calculate Your ROAS Potential', 
      lv: 'Aprēķināt ROAS Potenciālu' 
    },
    stats: [
      { value: '€14.8M+', label: { en: 'Ad Spend Managed', lv: 'Pārvaldītais Reklāmas Budžets' } },
      { value: '4.4x', label: { en: 'Average Client ROAS', lv: 'Vidējais Klientu ROAS' } },
      { value: '-38%', label: { en: 'Average CPA Reduction', lv: 'Vidējais CPA Samazinājums' } },
      { value: '96%', label: { en: 'Client Retention Rate', lv: 'Klientu Noturības Rādītājs' } },
    ]
  },
  badges: {
    certifiedGoogle: { en: 'Google Partner Certified', lv: 'Sertificēts Google Partneris' },
    ga4Specialists: { en: 'GA4 & Server-Side GTM Elite', lv: 'GA4 & Server-Side GTM Eksperti' },
    searchSpecialists: { en: 'Search & Shopping Specialists', lv: 'Search & Shopping Eksperti' },
    noLockIn: { en: '0 Long-Term Contracts Required', lv: 'Bez Ilgtermiņa Saistībām' },
  },
  calculator: {
    title: { en: 'Google Ads Revenue & ROAS Simulator', lv: 'Google Ads Ieņēmumu un ROAS Simulators' },
    subtitle: { 
      en: 'See how much untapped revenue is hidden inside your current Google marketing pipeline.', 
      lv: 'Uzziniet, cik daudz neizmantota ieņēmumu potenciāla slēpjas jūsu pašreizējā Google kampaņu struktūrā.' 
    },
    industryPresetLabel: { en: 'Select Your Business Model:', lv: 'Izvēlieties Biznesa Modeli:' },
    monthlySpend: { en: 'Monthly Google Ad Spend (€):', lv: 'Mēneša Google Ads Budžets (€):' },
    currentRoas: { en: 'Current ROAS (e.g. 2.5x):', lv: 'Pašreizējais ROAS (piem. 2.5x):' },
    targetRoas: { en: 'Estimated Ahead Media ROAS:', lv: 'Prognozētais Ahead Media ROAS:' },
    avgOrderValue: { en: 'Average Order / Deal Value (€):', lv: 'Vidējais Pirkuma / Darījuma Čeks (€):' },
    projectedMonthlyRevenue: { en: 'Projected Monthly Revenue', lv: 'Prognozētie Mēneša Ieņēmumi' },
    additionalGrossProfit: { en: 'Estimated Monthly Revenue Lift', lv: 'Prognozētais Mēneša Ieņēmumu Pieaugums' },
    projectedConversions: { en: 'Estimated Orders / Leads', lv: 'Prognozētie Pirkumi / Pieteikumi' },
    projectedCpa: { en: 'Target Cost Per Acquisition', lv: 'Mērķa Iegūšanas Izmaksas (CPA)' },
    claimThisResult: { en: 'Unlock This Growth In Your Account', lv: 'Aktivizēt Šo Izaugsmi Jūsu Kontā' },
    disclaimer: { 
      en: '*Based on historical performance improvements achieved across 40+ client accounts within 90 days.', 
      lv: '*Aprēķins balstīts uz vēsturiskajiem rezultātiem 40+ klientu kontos pirmo 90 dienu laikā.' 
    }
  },
  auditTool: {
    badge: { en: 'Instant 60-Second Diagnostic', lv: 'Tūlītēja 60 Sekunžu Diagnostika' },
    title: { en: 'Google Ads Health & Tracking Scanner', lv: 'Google Ads un Analītikas Veselības Pārbaude' },
    desc: { 
      en: 'Answer 4 quick questions to see your estimated wasted spend and optimization score.', 
      lv: 'Atbildiet uz 4 ātriem jautājumiem, lai uzzinātu iespējamo budžeta izšķērdēšanu un konta novērtējumu.' 
    },
    step1Title: { en: 'What is your primary website / business domain?', lv: 'Kāda ir jūsu mājaslapas adrese / nozare?' },
    step2Title: { en: 'What is your current monthly Google Ads spend?', lv: 'Kāds ir jūsu pašreizējais mēneša Google Ads budžets?' },
    step3Title: { en: 'Which campaign types are you currently running?', lv: 'Kādus kampaņu tipus pašlaik izmantojat?' },
    step4Title: { en: 'What is your current tracking infrastructure?', lv: 'Kāda ir jūsu pašreizējā datu uzskaites sistēma?' },
    nextStep: { en: 'Continue', lv: 'Turpināt' },
    prevStep: { en: 'Back', lv: 'Atpakaļ' },
    generateDiagnosis: { en: 'Calculate Performance Score', lv: 'Ģenerēt Diagnostikas Rezultātu' },
    scoreTitle: { en: 'Your Google Ads Performance Score', lv: 'Jūsu Google Ads Veiktspējas Rezultāts' },
    estimatedWaste: { en: 'Estimated Monthly Wasted Spend:', lv: 'Iespējamais Nelietderīgais Tēriņš Mēnesī:' },
    keyLeakages: { en: 'Critical Optimization Leaks Detected:', lv: 'Konstatētās Optimizācijas Kļūdas:' },
    actionPlan: { en: 'Recommended 3-Phase Action Plan:', lv: 'Ieteicamais Rīcības Plāns:' },
    requestFullPdf: { en: 'Request Full 30-Point Audit Report', lv: 'Pieprasīt Pilnu 30-Punktu Audita Ziņojumu' },
  },
  services: {
    badge: { en: 'Core Capabilities', lv: 'Mūsu Ekspertīze' },
    title: { en: 'Full-Funnel Google Marketing Stack', lv: 'Pilna Cikla Google Mārketinga Ekosistēma' },
    subtitle: { 
      en: 'We don’t do generic social media posts. We exclusively engineer high-converting Google ad campaigns that drive measurable pipeline and sales.', 
      lv: 'Mēs nenodarbojamies ar vispārīgiem sociālo tīklu ierakstiem. Mēs specializējamies tikai augstas atdeves Google reklāmās, kas nes reālus pirkumus un peļņu.' 
    },
    viewDeliverables: { en: 'Explore Strategy & Deliverables', lv: 'Apskatīt Stratēģiju un Sastāvdaļas' },
  },
  caseStudies: {
    badge: { en: 'Proven Track Record', lv: 'Reāli Klientu Rezultāti' },
    title: { en: 'Real Revenue. Verified Google ROAS.', lv: 'Reāli Ieņēmumi. Pārbaudīts Google ROAS.' },
    subtitle: { 
      en: 'Discover how we transformed stagnant ad accounts into high-velocity profit engines for European brands.', 
      lv: 'Kā mēs palīdzējām Eiropas un Baltijas zīmoliem pārvērst stagnējošus kontus par peļņu nesošiem dzinējiem.' 
    },
    filterAll: { en: 'All Industries', lv: 'Visas Nozares' },
    filterEcom: { en: 'E-Commerce', lv: 'E-Komercija' },
    filterB2B: { en: 'B2B & Tech', lv: 'B2B un Tehnoloģijas' },
    filterRetail: { en: 'Home & Retail', lv: 'Mazumtirdzniecība' },
    filterLocal: { en: 'Healthcare & Local', lv: 'Pakalpojumi & Klīnikas' },
    beforeAfter: { en: 'Performance Shift', lv: 'Rezultātu Izmaiņas' },
    challengeLabel: { en: 'The Challenge:', lv: 'Izaicinājums:' },
    solutionLabel: { en: 'Our Google Strategy:', lv: 'Ahead Media Risinājums:' },
  },
  methodology: {
    badge: { en: 'The Ahead Precision Engine', lv: 'Ahead Media Metodika' },
    title: { en: 'How We Systematically Scale Your Google Pipeline', lv: 'Kā Mēs Sistemātiski Audzējam Jūsu Ieņēmumus' },
    subtitle: { 
      en: 'A battle-tested 4-step framework engineered from managing millions in Google Ad spend.', 
      lv: 'Pārbaudīta 4 posmu sistēma, kas radīta, pārvaldot miljoniem eiro reklāmas budžetu.' 
    },
    steps: [
      {
        number: '01',
        title: { en: 'Forensic Tracking & Ad Account Audit', lv: 'Dziļais Analītikas un Konta Audits' },
        desc: { 
          en: 'We fix leaky conversion tracking, configure server-side GTM, clean up negative keywords, and eliminate wasted budget on day one.', 
          lv: 'Novēršam kļūdas konversiju uzskaitē, ieviešam server-side GTM, iztīrām negatīvos atslēgvārdus un apturam liekos tēriņus jau 1. dienā.' 
        }
      },
      {
        number: '02',
        title: { en: 'High-Intent Architecture & Feed Engineering', lv: 'Augstas Intensitātes Struktūra un Preču Plūsmas' },
        desc: { 
          en: 'We rebuild granular Search campaigns, segment Shopping by product margin tiers, and optimize Google Merchant Center feeds for maximum visibility.', 
          lv: 'Pārveidojam meklēšanas kampaņu struktūru, sadalām Shopping kampaņas pēc peļņas maržām un optimizējam Merchant Center preču plūsmas.' 
        }
      },
      {
        number: '03',
        title: { en: 'Smart Bidding & 1st-Party Audience Signals', lv: 'Smart Bidding un Pirmās Puses Datu Signāli' },
        desc: { 
          en: 'We train Google’s AI with high-value customer match lists, value-based bidding (tROAS / tCPA), and enhanced offline conversion imports.', 
          lv: 'Apmācām Google algoritmus ar vērtīgāko klientu datiem, ieviešam vērtībā balstītu solīšanu (tROAS) un bezsaistes konversiju importu.' 
        }
      },
      {
        number: '04',
        title: { en: 'Continuous Creative Refresh & Global Scaling', lv: 'Nepārtraukta Radošo Materiālu Testēšana un Mērogošana' },
        desc: { 
          en: 'Weekly search term sculpting, YouTube & Demand Gen video asset iteration, and aggressive scaling into new high-performing markets.', 
          lv: 'Iknedēļas meklēšanas frāžu analīze, YouTube un Demand Gen materiālu testēšana un agresīva paplašināšanās jaunos tirgos.' 
        }
      }
    ]
  },
  pricing: {
    badge: { en: 'Transparent Models', lv: 'Caurspīdīgas Sadarbības Formas' },
    title: { en: 'Simple, Growth-Aligned Pricing', lv: 'Skaidri un Izaugsmei Pielāgoti Piedāvājumi' },
    subtitle: { 
      en: 'No hidden setup fees. No 12-month hostage contracts. Just measurable ROI from day 1.', 
      lv: 'Nav slēptu maksu. Nav ilgtermiņa piespiedu līgumu. Tikai izmērāma atdeve no 1. dienas.' 
    },
    monthlyPlan: { en: '/month', lv: '/mēn' },
    customQuote: { en: 'Custom Quote', lv: 'Individuāls Piedāvājums' },
    getStarted: { en: 'Start With Free Audit', lv: 'Sākt ar Bezmaksas Auditu' },
    contactForEnterprise: { en: 'Book Scaling Call', lv: 'Pieteikt Stratēģijas Zvanu' },
  },
  testimonials: {
    badge: { en: 'Client Endorsements', lv: 'Klientu Atsauksmes' },
    title: { en: 'Trusted by High-Growth European Founders', lv: 'Mums Uzticas Ambiciozi Eiropas Uzņēmumu Vadītāji' },
  },
  faq: {
    badge: { en: 'Got Questions?', lv: 'Biežāk Uzdotie Jautājumi' },
    title: { en: 'Frequently Asked Questions', lv: 'Biežāk Uzdotie Jautājumi' },
    items: [
      {
        q: { en: 'Why choose Ahead Media over a standard generalist marketing agency?', lv: 'Kāpēc izvēlēties Ahead Media, nevis vispārēju mārketinga aģentūru?' },
        a: { 
          en: 'Most agencies offer everything from social media graphics to SEO, resulting in mediocre results everywhere. We are 100% focused on Google’s performance ecosystem (Search, Shopping, YouTube, GA4, Demand Gen). You get senior Google specialists dedicated solely to driving measurable pipeline and ROAS.', 
          lv: 'Lielākā daļa aģentūru piedāvā visu – no sociālo tīklu bildēm līdz SEO, kā rezultātā nekas netiek darīts dziļumā. Mēs esam 100% fokusēti uz Google reklāmas un analītikas ekosistēmu (Search, Shopping, YouTube, GA4, Demand Gen).' 
        }
      },
      {
        q: { en: 'Do you require long-term contracts?', lv: 'Vai jums ir obligāti ilgtermiņa līgumi?' },
        a: { 
          en: 'No. We work on flexible monthly agreements with a 30-day notice period. We believe client retention should be earned every single month through clear performance reports and profitable ROAS, not legal handcuffs.', 
          lv: 'Nē. Mēs strādājam ar elastīgiem mēneša līgumiem. Mēs uzskatām, ka klientu uzticība ir jānopelna ar peļņu un rezultātiem katru mēnesi, nevis ar piespiedu līgumiem.' 
        }
      },
      {
        q: { en: 'What minimum Google ad spend do you recommend?', lv: 'Kāds ir ieteicamais minimālais Google Ads budžets?' },
        a: { 
          en: 'To allow Google’s smart bidding algorithms to gather sufficient conversion data and achieve maximum ROI, we typically work with brands spending at least €1,500/month on Google Ads. For enterprise scaling, our systems manage €50k+/month accounts.', 
          lv: 'Lai Google algoritmi varētu iegūt pietiekamus datus efektīvai optimizācijai, mēs parasti strādājam ar uzņēmumiem, kuru reklāmas budžets ir no €1,500/mēn. Lielākiem klientiem pārvaldām arī €50k+/mēn.' 
        }
      },
      {
        q: { en: 'How fast can we see results after onboarding?', lv: 'Cik ātri būs redzami pirmie rezultāti?' },
        a: { 
          en: 'Within the first 7–10 days, we complete the tracking overhaul and campaign restructure. Most clients experience immediate reduction in wasted ad spend and initial ROAS improvements within weeks 2 to 4.', 
          lv: 'Pirmajās 7–10 dienās mēs pabeidzam datu uzskaites sakārtošanu un kampaņu pārstrukturēšanu. Vairums klientu jūt lieko tēriņu samazinājumu un ROAS pieaugumu jau 2.–4. nedēļā.' 
        }
      },
      {
        q: { en: 'Who will actually manage my Google Ads account?', lv: 'Kas konkrēti pārvaldīs manu Google Ads kontu?' },
        a: { 
          en: 'You work directly with dedicated senior Google Marketing specialists, led by Rihards. No junior account managers or endless middle-men passing messages.', 
          lv: 'Jūs strādājat tieši ar pieredzējušiem Google mārketinga ekspertiem Riharda vadībā, bez nepieredzējušiem starpniekiem vai bezgalīgas sarakstes.' 
        }
      }
    ]
  },
  modal: {
    title: { en: 'Request Your Free 30-Point Google Ads Audit', lv: 'Pieteikt Bezmaksas 30-Punktu Google Ads Auditu' },
    subtitle: { 
      en: 'Get an actionable forensic breakdown of your account leaks, feed flaws, and growth potential.', 
      lv: 'Saņemiet detalizētu analīzi par jūsu konta kļūdām, preču plūsmas trūkumiem un izaugsmes iespējām.' 
    },
    websiteLabel: { en: 'Website Domain / URL', lv: 'Mājaslapas Adrese' },
    websitePlaceholder: { en: 'e.g. yourstore.com', lv: 'piem. jusu-veikals.lv' },
    nameLabel: { en: 'Your Name', lv: 'Jūsu Vārds' },
    emailLabel: { en: 'Work Email Address', lv: 'E-pasta Adrese' },
    phoneLabel: { en: 'Phone (Optional)', lv: 'Tālrunis (Neobligāti)' },
    spendLabel: { en: 'Current Monthly Google Ads Spend', lv: 'Pašreizējais Mēneša Google Ads Budžets' },
    spendOption1: { en: 'Under €1,500 / month', lv: 'Līdz €1,500 / mēn' },
    spendOption2: { en: '€1,500 - €5,000 / month', lv: '€1,500 - €5,000 / mēn' },
    spendOption3: { en: '€5,000 - €20,000 / month', lv: '€5,000 - €20,000 / mēn' },
    spendOption4: { en: '€20,000+ / month', lv: 'Virs €20,000 / mēn' },
    notesLabel: { en: 'Primary Goals or Current Bottlenecks', lv: 'Galvenais Mērķis vai Pašreizējie Izaicinājumi' },
    notesPlaceholder: { en: 'e.g. Scale ROAS in Germany, fix low conversion rate on Search...', lv: 'piem. Palielināt ROAS Baltijā un Skandināvijā, sakārtot GA4...' },
    submitBtn: { en: 'Claim Free Audit Now', lv: 'Nosūtīt Audita Pieteikumu' },
    submittedSuccessTitle: { en: 'Audit Request Received!', lv: 'Pieteikums Veiksmīgi Saņemts!' },
    submittedSuccessDesc: { 
      en: 'The Ahead Media growth team has received your request. We will review your account metrics and send your tailored action plan to your inbox within 24-48 business hours.', 
      lv: 'Ahead Media komanda ir saņēmusi jūsu pieteikumu. Mēs izskatīsim jūsu datus un nosūtīsim konkrētu rīcības plānu uz jūsu e-pastu 24-48 stundu laikā.' 
    },
    directContact: { en: 'Need urgent assistance? Reach us directly at', lv: 'Steidzams jautājums? Rakstiet mums tieši uz' },
    closeBtn: { en: 'Close', lv: 'Aizvērt' }
  },
  seo: {
    badge: { en: 'Organic Authority & Rankings', lv: 'Organiskā Meklēšana & Pozīcijas' },
    title: { en: 'Technical & Commercial SEO Domination', lv: 'Tehniskā un Komerciālā SEO Optimizācija' },
    subtitle: { 
      en: 'Capture compounding organic traffic that converts into paying customers with technical perfection, topical authority, and high-tier link building.', 
      lv: 'Piesaistiet augstas kvalitātes organisko apmeklētāju plūsmu ar tehniski nevainojamu vietni, atslēgvārdu autoritāti un kvalitatīvām saitēm.' 
    },
    cta: { en: 'Request Free SEO Audit', lv: 'Pieteikt Bezmaksas SEO Auditu' },
  },
  webdev: {
    badge: { en: 'High-Performance Web Engineering', lv: 'Mājaslapu & E-Veikalu Izstrāde' },
    title: { en: 'Conversion-Engineered E-Commerce & Web Platforms', lv: 'Konversijām Optimizēti E-Veikali un Vietnes' },
    subtitle: { 
      en: 'Lightning-fast Shopify, Webflow, and custom web applications built for maximum checkout velocity and flawless mobile conversions.', 
      lv: 'Ātras, modernas Shopify, Webflow un pielāgotas mājaslapas, kas radītas maksimālam pārdošanas ātrumam un nevainojamai lietotāja pieredzei.' 
    },
    cta: { en: 'Discuss Your Web Project', lv: 'Pieteikt Mājaslapas Projektu' },
  },
  metaAds: {
    badge: { en: 'Direct-Response Meta Scaling', lv: 'Meta Ads & Direct-Response Reklāmas' },
    title: { en: 'High-ROAS Facebook & Instagram Ad Engines', lv: 'Augstas Atdeves Facebook & Instagram Reklāmas' },
    subtitle: { 
      en: 'Scale brand customer acquisition profitably with Advantage+ Shopping campaigns, high-velocity creative testing matrices, and robust Conversions API (CAPI) server tracking.', 
      lv: 'Mērogojiet jaunu klientu piesaisti ar Advantage+ iepirkšanās kampaņām, dinamisku video reklāmu testēšanu un servera puses Conversions API (CAPI) datu uzskaiti.' 
    },
    cta: { en: 'Request Meta Ads Audit', lv: 'Pieteikt Meta Ads Auditu' },
  },
  email: {
    badge: { en: 'Lifecycle Retention & Automation', lv: 'E-pasta Mārketings & Automatizācija' },
    title: { en: 'Automated Klaviyo & Lifecycle Email Engines', lv: 'Automatizētas E-pastu Piltuves & Pārdošana' },
    subtitle: { 
      en: 'Turn one-time buyers into repeat brand evangelists. Generate 25–40% of your total e-commerce revenue on pure autopilot with segmentation and high-converting copy.', 
      lv: 'Pārvērtiet vienreizējos pircējus lojālos klientos. Ģenerējiet 25–40% no e-veikala apgrozījuma automātiskajās e-pastu sērijās ar pārdomātu segmentāciju.' 
    },
    cta: { en: 'Unlock Automated Email Revenue', lv: 'Aktivizēt E-pastu Ieņēmumus' },
  },
  content: {
    badge: { en: 'Direct-Response Creative Production', lv: 'Video Filmēšana & Radošie Materiāli' },
    title: { en: 'High-Converting Video Filming & UGC Studio', lv: 'Pārdošanas Video Filmēšana & UGC Saturs' },
    subtitle: { 
      en: 'Stop the scroll with authentic UGC, cinematic 4K product filming, and viral hooks engineered for TikTok, Meta Reels, and YouTube ads.', 
      lv: 'Piesaistiet uzmanību ar autentisku UGC saturu, 4K studijas produktu video un āķiem, kas radīti TikTok, Instagram Reels un YouTube reklāmām.' 
    },
    cta: { en: 'Order Video Creative Production', lv: 'Pieteikt Video Filmēšanu' },
  },
  footer: {
    tagline: { 
      en: 'Google Premier Growth Agency engineering elite Google Ads, high-converting web development, SEO authority, Meta Ads scaling, automated email funnels, and direct-response video production for European market leaders.', 
      lv: 'Sertificēta Google izaugsmes aģentūra: Google Ads reklāmas, e-veikalu izstrāde, SEO autoritāte, Meta Ads, e-pastu mārketings un pārdošanas video filmēšana.' 
    },
    location: { en: 'Riga, Latvia • Serving Clients Across Europe', lv: 'Rīga, Latvija • Sadarbība ar klientiem visā Eiropā' },
    rights: { en: 'Ahead Media (aheadmedia.lv). All rights reserved.', lv: 'Ahead Media (aheadmedia.lv). Visas tiesības aizsargātas.' },
    googlePartnerDisclaimer: { 
      en: 'Ahead Media is an independent digital performance marketing agency specializing in Google Marketing solutions.', 
      lv: 'Ahead Media ir neatkarīga digitālās veiktspējas mārketinga aģentūra, kas specializējas Google reklāmas risinājumos.' 
    }
  }
};
