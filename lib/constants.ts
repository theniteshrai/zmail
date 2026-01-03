/**
 * ZenMail Constants
 */

// Currency types
export const CURRENCIES = {
  INR: { symbol: "₹", name: "Indian Rupee", code: "INR" },
  USD: { symbol: "$", name: "US Dollar", code: "USD" },
  EUR: { symbol: "€", name: "Euro", code: "EUR" },
} as const;

export type CurrencyCode = keyof typeof CURRENCIES;

// Pricing plans
export const PLANS = {
  STARTUP: {
    id: "startup",
    name: "Startup",
    description: "Perfect for small businesses and startups",
    prices: {
      INR: { monthly: 9, annual: 86 },
      USD: { monthly: 0.11, annual: 1.06 },
      EUR: { monthly: 0.10, annual: 0.96 },
    },
    features: [
      "5 Email Accounts",
      "0.5 GB Storage per Account",
      "Basic Email Security",
      "IMAP/POP3 Support",
      "Webmail Access",
      "Mobile App Support",
      "24/7 Email Support",
    ],
    popular: false,
  },
  BUSINESS: {
    id: "business",
    name: "Business",
    description: "Ideal for growing businesses",
    prices: {
      INR: { monthly: 39, annual: 374 },
      USD: { monthly: 0.47, annual: 4.51 },
      EUR: { monthly: 0.43, annual: 4.12 },
    },
    features: [
      "25 Email Accounts",
      "10 GB Storage per Account",
      "Advanced Email Security",
      "Custom Domain Support",
      "Email Forwarding & Aliases",
      "Calendar & Contacts Sync",
      "Priority Support",
      "99.9% Uptime SLA",
    ],
    popular: true,
  },
  ENTERPRISE: {
    id: "enterprise",
    name: "Enterprise",
    description: "For large organizations",
    prices: {
      INR: { monthly: 79, annual: 758 },
      USD: { monthly: 0.95, annual: 9.14 },
      EUR: { monthly: 0.87, annual: 8.35 },
    },
    features: [
      "Unlimited Email Accounts",
      "30 GB Storage per Account",
      "Enterprise Security Suite",
      "Dedicated IP Address",
      "Advanced Spam Protection",
      "Email Archiving",
      "API Access",
      "Dedicated Account Manager",
      "Custom SLA",
    ],
    popular: false,
  },
} as const;

export type PlanId = keyof typeof PLANS;

// Email security tools
export const TOOLS = {
  DMARC: {
    id: "dmarc",
    name: "DMARC Analyzer",
    description: "Check your domain's DMARC record",
    path: "/tools/dmarc",
    icon: "Shield",
  },
  SPF: {
    id: "spf",
    name: "SPF Checker",
    description: "Validate your SPF record",
    path: "/tools/spf",
    icon: "CheckCircle",
  },
  DKIM: {
    id: "dkim",
    name: "DKIM Validator",
    description: "Test your DKIM configuration",
    path: "/tools/dkim",
    icon: "Key",
  },
  MX: {
    id: "mx",
    name: "MX Lookup",
    description: "Check mail server records",
    path: "/tools/mx",
    icon: "Server",
  },
  BLACKLIST: {
    id: "blacklist",
    name: "Blacklist Checker",
    description: "Check if your domain is blacklisted",
    path: "/tools/blacklist",
    icon: "AlertTriangle",
  },
  DOMAIN: {
    id: "domain",
    name: "Domain Checker",
    description: "Check domain availability",
    path: "/tools/domain-checker",
    icon: "Globe",
  },
  WHOIS: {
    id: "whois",
    name: "WHOIS Lookup",
    description: "Get domain registration info",
    path: "/tools/whois",
    icon: "Info",
  },
} as const;

export type ToolId = keyof typeof TOOLS;

// Navigation links
export const NAV_LINKS = {
  SOLUTIONS: [
    { name: "Email for Startups", href: "/startup" },
    { name: "Email for Business", href: "/business" },
    { name: "Enterprise Email", href: "/enterprise" },
    { name: "Domain Registration", href: "/domains" },
  ],
  TOOLS: [
    { name: "DMARC Analyzer", href: "/tools/dmarc" },
    { name: "SPF Checker", href: "/tools/spf" },
    { name: "DKIM Validator", href: "/tools/dkim" },
    { name: "MX Lookup", href: "/tools/mx" },
    { name: "Blacklist Checker", href: "/tools/blacklist" },
    { name: "WHOIS Lookup", href: "/tools/whois" },
  ],
  COMPANY: [
    { name: "About Us", href: "/about" },
    { name: "Reseller Program", href: "/resellers" },
    { name: "Contact", href: "/contact" },
    { name: "Help Center", href: "/help" },
  ],
} as const;

// Reseller program
export const RESELLER = {
  COMMISSION_RATE: 0.40, // 40% commission
  MIN_CUSTOMERS: 5,
  PAYMENT_THRESHOLD: 1000, // Minimum amount to request payout
} as const;

// Domain TLDs with prices (in INR)
export const DOMAIN_TLDS = [
  { tld: ".com", price: 799, popular: true },
  { tld: ".in", price: 599, popular: true },
  { tld: ".net", price: 899, popular: false },
  { tld: ".org", price: 899, popular: false },
  { tld: ".io", price: 2999, popular: true },
  { tld: ".co", price: 1999, popular: false },
  { tld: ".ai", price: 5999, popular: false },
  { tld: ".app", price: 1499, popular: false },
] as const;

// Discount percentages
export const DISCOUNTS = {
  ANNUAL: 20, // 20% off annual plans
  REFERRAL: 10, // 10% off for referrals
  RESELLER: 40, // 40% commission for resellers
} as const;

// API endpoints for DNS lookups
export const DNS_API = {
  GOOGLE: "https://dns.google/resolve",
  CLOUDFLARE: "https://cloudflare-dns.com/dns-query",
} as const;

// Blacklist checking services
export const BLACKLIST_SERVICES = [
  "zen.spamhaus.org",
  "bl.spamcop.net",
  "b.barracudacentral.org",
  "dnsbl.sorbs.net",
  "spam.dnsbl.sorbs.net",
  "psbl.surriel.com",
  "ubl.unsubscore.com",
  "cbl.abuseat.org",
] as const;

// Email regex
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Domain regex
export const DOMAIN_REGEX = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$/i;

// Status types
export const STATUS = {
  SUCCESS: "success",
  WARNING: "warning",
  ERROR: "error",
  INFO: "info",
  LOADING: "loading",
} as const;

export type StatusType = typeof STATUS[keyof typeof STATUS];

// Feature highlights
export const FEATURES = [
  {
    icon: "Shield",
    title: "Enterprise Security",
    description: "Advanced spam protection, virus scanning, and encryption",
  },
  {
    icon: "Zap",
    title: "Lightning Fast",
    description: "Optimized servers for instant email delivery worldwide",
  },
  {
    icon: "Globe",
    title: "Global Reach",
    description: "Servers in multiple countries for best performance",
  },
  {
    icon: "Lock",
    title: "100% Privacy",
    description: "Your data is encrypted and never shared with third parties",
  },
  {
    icon: "HeadphonesIcon",
    title: "24/7 Support",
    description: "Expert support team available round the clock",
  },
  {
    icon: "TrendingUp",
    title: "99.9% Uptime",
    description: "Reliable infrastructure with guaranteed uptime",
  },
] as const;

// Checkout steps
export const CHECKOUT_STEPS = [
  { id: 1, name: "Domain", description: "Select or enter domain" },
  { id: 2, name: "Plan", description: "Choose your plan" },
  { id: 3, name: "Account", description: "Create account" },
  { id: 4, name: "Payment", description: "Complete payment" },
] as const;

// Password requirements
export const PASSWORD_REQUIREMENTS = {
  MIN_LENGTH: 8,
  REQUIRE_UPPERCASE: true,
  REQUIRE_LOWERCASE: true,
  REQUIRE_NUMBER: true,
  REQUIRE_SPECIAL: true,
} as const;

// Maximum values
export const MAX_VALUES = {
  EMAIL_ACCOUNTS_STARTUP: 5,
  EMAIL_ACCOUNTS_BUSINESS: 25,
  EMAIL_ACCOUNTS_ENTERPRISE: -1, // Unlimited
  STORAGE_STARTUP: 0.5, // GB
  STORAGE_BUSINESS: 10, // GB
  STORAGE_ENTERPRISE: 30, // GB
} as const;

// Social media links
export const SOCIAL_LINKS = {
  TWITTER: "https://twitter.com/zenmail",
  FACEBOOK: "https://facebook.com/zenmail",
  LINKEDIN: "https://linkedin.com/company/zenmail",
  INSTAGRAM: "https://instagram.com/zenmail",
} as const;

// Contact information
export const CONTACT_INFO = {
  EMAIL: "support@zenmail.cloud",
  PHONE: "+91 92093-90992",
  ADDRESS: "511 Kokarya Business Synergy Center, Bangalore, Karnataka 560010, India",
} as const;
