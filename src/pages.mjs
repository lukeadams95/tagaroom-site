// Page list. Each entry renders one design file; `patches` are small,
// explicit edits applied to the design source before rendering (they fail
// the build if the design changes underneath them).

import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { readDesign, evalVals, patch } from './lib/dc.mjs';
import { ECWID_CONFIG } from './partials.mjs';
import { policyPage } from './policy.mjs';
import { sitemapPage, notFoundPage } from './sitemap.mjs';
import { coach, coachPage, companies } from './coach.mjs';
import { offerPages } from './offers.mjs';
import { guidePage, guideJsonLd, storageUnitLabels, seniorMoveManagers, numberedBoxInventory, movingWithKidsWinterBreak } from './guides.mjs';
import { NAV } from './site.mjs';
import storePolicies from './policies/store.mjs';
import shippingPolicy from './policies/shipping.mjs';
import returnPolicy from './policies/returns.mjs';
import { SHOP, AUDIENCES, ECWID_STORE_ID, SITE_URL } from './site.mjs';

const T = s => `${s} | TAG-A-ROOM`;

const footerPatches = {
  template: [
    ['<a href="#" aria-label="TAG-A-ROOM home"', '<a href="index.html" aria-label="TAG-A-ROOM home"'],
    ['<a href="#" aria-label="Instagram"', '<a href="https://www.instagram.com/tagaroom/" target="_blank" rel="noopener" aria-label="Instagram"'],
    ['<a href="#" aria-label="Facebook"', '<a href="https://www.facebook.com/tagaroom/" target="_blank" rel="noopener" aria-label="Facebook"'],
    ['<sc-for list="{{ company }}" as="n" hint-placeholder-count="5"><a href="#"', '<sc-for list="{{ company }}" as="n" hint-placeholder-count="5"><a href="{{ n.href }}"'],
    ['<sc-for list="{{ policies }}" as="n" hint-placeholder-count="3"><a href="#"', '<sc-for list="{{ policies }}" as="n" hint-placeholder-count="3"><a href="{{ n.href }}"'],
    ['style-hover="color:#014F8A">{{ n }}</a></sc-for></div>\n      <h4', 'style-hover="color:#014F8A">{{ n.t }}</a></sc-for></div>\n      <h4'],
    ['style-hover="color:#014F8A">{{ n }}</a></sc-for></div>\n    </div>\n  </div>', 'style-hover="color:#014F8A">{{ n.t }}</a></sc-for></div>\n    </div>\n  </div>'],
  ],
  script: [
    ["company: ['About', 'Blog', 'Gallery', 'Templates', 'Contact'],", "company: [['About', 'About%20Us.dc.html'], ['Blog', 'Blog.dc.html'], ['Gallery', 'Gallery.dc.html'], ['Templates', 'Label%20Templates.dc.html'], ['Contact', 'Contact%20Us.dc.html'], ['Sitemap', 'sitemap.html'], ['XML Sitemap', 'sitemap.xml']].map(([t, href]) => ({ t, href })),"],
    ["policies: ['Shipping', 'Returns', 'General']", "policies: [['Shipping', 'shipping-policies.html'], ['Returns', 'return-policies.html'], ['General', 'policies.html']].map(([t, href]) => ({ t, href }))"],
  ],
};

const POST = slug => `Blog%20Post.dc.html?post=${slug}`;
const FOR = ['For Professional Movers', 'For Realtors', 'For Mortgage Companies', 'For Restoration Companies', 'For Move Managers and Organizers', 'For Apartments and Property Managers', 'For DIY Families'].map(n => encodeURI(n) + '.dc.html');

// Organization JSON-LD for the homepage, About and Contact pages (AI-review gap: no JSON-LD). Facts from the live /contact page.
const TAR_ORG = {
  '@context': 'https://schema.org', '@type': 'Organization', '@id': 'https://tagaroom.com/#organization',
  name: 'TAG-A-ROOM', url: 'https://tagaroom.com/', logo: 'https://tagaroom.com/uploads/logo-1790711738779-iq0a.webp',
  email: 'info@tagaroom.com', telephone: '+1-210-564-0147',
  address: { '@type': 'PostalAddress', streetAddress: '11031 Perrin Beitel', addressLocality: 'San Antonio', addressRegion: 'TX', postalCode: '78217', addressCountry: 'US' },
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+1-210-564-0147', email: 'info@tagaroom.com' },
  sameAs: ['https://www.facebook.com/tagaroom/', 'https://www.instagram.com/tagaroom/'],
};
const home = {
  design: 'Homepage', out: 'index.html', scripts: ['js/home.js'], ecwid: 'preconnect',
  jsonLd: TAR_ORG,
  title: 'TAG-A-ROOM® | Professional Color-Coded Moving Labels',
  description: 'TAG-A-ROOM®, the original creator of the color-coded moving and storage label system. Professional moving labels trusted by movers and real estate pros. Made in USA, supports veterans.',
  patches: {
    template: [
      // Inline store view (hidden until a shop link is used) and the normal homepage.
      ['<div style="display:{{ storeDisplay }};background:#fff">', '<div data-store-view hidden style="background:#fff">'],
      ['<div style="display:{{ homeDisplay }}">', '<div data-home-view>'],
      ['<div ref="{{ vpRef }}" style=', '<div data-marquee style='],
      ['<div ref="{{ trackRef }}" style=', '<div data-marquee-track style='],
      ['<div ref="{{ revRef }}" style=', '<div data-rev-track style='],
      ['“{{ r.body }}”', '“<span data-short>{{ r.s }}</span><span data-full hidden>{{ r.f }}</span>”'],
      // Category grid columns depended on window width; CSS media queries now.
      ['"><div style="display:grid;grid-template-columns:{{ catCols }};', '"><div class="home-cat-grid" style="display:grid;'],
      // Placeholder links in the design that have real destinations now.
      ['<a href="#" style="display:flex;flex-direction:column;align-items:center;gap:18px;width:140px', '<a href="{{ a.href }}" style="display:flex;flex-direction:column;align-items:center;gap:18px;width:140px'],
      // Moving tips: three videos from the Moving Tips page instead of blog cards.
      ['<a href="#" style="font-weight:700">View all posts →</a>', '<a href="Moving%20Tips.dc.html" style="font-weight:700">View all moving tips →</a>'],
      ['    <sc-for list="{{ posts }}" as="p" hint-placeholder-count="4">\n      <article style="background:#fff;border:1px solid #E3E8EE;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;transition:transform .2s,box-shadow .2s" style-hover="transform:translateY(-4px);box-shadow:0 12px 28px rgba(20,32,46,.14)">\n        <div style="aspect-ratio:16/10;background:#fff center/cover no-repeat;background-image:url({{ p.img }})"></div>\n        <div style="padding:22px;display:flex;flex-direction:column;flex:1;gap:14px">\n          <h3 style="font-family:\'Archivo\',sans-serif;font-style:italic;font-weight:900;font-size:22px;line-height:1.15;margin:0;letter-spacing:-.01em;flex:1">{{ p.t }}</h3>\n          <a href="#" style="font-weight:700;font-size:15px">Read More →</a>\n        </div>\n      </article>\n    </sc-for>', '    <sc-for list="{{ videos }}" as="v">\n      <article style="background:#fff;border:1px solid #E3E8EE;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;transition:transform .2s,box-shadow .2s" style-hover="transform:translateY(-4px);box-shadow:0 12px 28px rgba(20,32,46,.14)">\n        <button type="button" data-yt="{{ v.id }}" aria-label="Play video: {{ v.t }}" style="position:relative;display:block;width:100%;aspect-ratio:16/9;padding:0;border:0;cursor:pointer;background:#111111 center/cover no-repeat;background-image:url(https://i.ytimg.com/vi/{{ v.id }}/hqdefault.jpg)" style-hover="filter:brightness(1.08)"><span aria-hidden="true" style="position:absolute;left:50%;top:50%;width:68px;height:68px;margin:-34px 0 0 -34px;border-radius:50%;background:#0169B8;box-shadow:0 0 0 5px rgba(255,255,255,.85),0 6px 18px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center"><svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M8 5.5v13l10.5-6.5z"/></svg></span></button>\n        <div style="padding:22px;display:flex;flex-direction:column;flex:1;gap:8px">\n          <h3 style="font-family:\'Archivo\',sans-serif;font-style:italic;font-weight:900;font-size:22px;line-height:1.15;margin:0;letter-spacing:-.01em">{{ v.t }}</h3>\n          <p style="margin:0;font-size:16px;line-height:1.5;color:#4A5A6C">{{ v.s }}</p>\n        </div>\n      </article>\n    </sc-for>'],
      ['<a href="#" style="font-weight:700;font-size:16px;border-bottom:2px solid #0169B8;padding-bottom:2px">Read Our Story →</a>', '<a href="About%20Us.dc.html" style="font-weight:700;font-size:16px;border-bottom:2px solid #0169B8;padding-bottom:2px">Read Our Story →</a>'],
    ],
    script: [
      // Shop links go to the designed shop pages (hero, store, CTA band) rather
      // than the bare inline store the design opened on the homepage.
      [".map(([s, id]) => '#!/' + s + '/c/' + id);", `.map((_, i) => ${JSON.stringify(SHOP.slice(1).map(s => encodeURI(s.design) + '.dc.html'))}[i]);`],
      ["const ALL = '#!/~/shop', PROD = '#!/Open-First-Dont-Load-Labels-125-Count/p/62956784';", "const ALL = 'All%20Products.dc.html', PROD = 'All%20Products.dc.html?product=62956784';"],
      // Video list for the homepage's Moving tips section (from the Moving Tips page).
      ['      posts: [', `      videos: [
        { id: 'Yz5mXi67MqM', t: 'An Organized Move Is a Better Move', s: 'How the color-coded system keeps every move on track.' },
        { id: '9D-xltneVdU', t: 'Door ID Labels', s: 'Tag each doorway so movers match boxes to rooms.' },
        { id: 'XBRzcpzmUfM', t: 'Start Early', s: 'Begin packing weeks ahead, starting with rooms you use least.' }
      ],
      posts: [`],
      ['return { t: r.t, n: r.n, body:', 'return { t: r.t, n: r.n, s: r.s, f: r.f, body:'],
      ['audiences: audNames.map((t, i) => ({ t, ', `audiences: audNames.map((t, i) => ({ t, href: ${JSON.stringify(FOR)}[i], `],
      ["img: 'assets/blog-checklist.png' }", `img: 'assets/blog-checklist.png', href: '${POST('complete-interstate-moving-checklist-2026')}' }`],
      ["img: 'assets/blog-gift-guide.png' }", `img: 'assets/blog-gift-guide.png', href: '${POST('realtor-closing-gift-guide-practical-moving-solutions')}' }`],
      ["img: 'assets/blog-labels.png' }", `img: 'assets/blog-labels.png', href: '${POST('properly-pack-a-cardboard-box-for-moving-storage')}' }`],
      ["img: 'assets/blog-boxes.png' }", `img: 'assets/blog-boxes.png', href: '${POST('the-stress-free-move-why-color-coded-labels-are-a-game-changer-for-your-new-home')}' }`],
    ],
  },
};

// All 16 shop pages render All Products.dc.html with a different slug.
const shopPatches = {
  template: [
    ['<div id="my-store-1805034"></div>', '<div id="my-store-1805034" data-category="{{ catId }}"></div>'],
    // Ecwid's featured products are re-rendered by shop.js from this template.
    ['<sc-if value="{{ hasFeatured }}" hint-placeholder-val="{{ false }}">\n<div style="background:#F5F7FA', '<sc-if value="{{ hasFeatured }}">\n<div data-featured hidden style="background:#F5F7FA'],
    ['<sc-for list="{{ featured }}" as="f" hint-placeholder-count="1">', '<template data-featured-tpl><sc-for list="{{ featured }}" as="f">'],
    ['letter-spacing:-.01em">{{ f.price }}</div>', 'letter-spacing:-.01em" data-featured-price>{{ f.price }}</div>'],
    ['  </sc-for>\n</section></div>\n</sc-if>', '  </sc-for></template>\n</section></div>\n</sc-if>'],
  ],
  script: [
    ["const s = 'all';", 'const s = this.props.slug;'],
    ['title: pg.t, tagline: pg.g,', 'title: pg.t, catId: pg.id || \'\', tagline: pg.g,'],
  ],
};
const FEATURED_TOKEN = { id: 0, title: '', href: '#', img: '', price: '' };

const cartPatches = {
  template: [
    // Both cart states render; cart.js shows the right one once Ecwid reports the cart.
    ['<sc-if value="{{ hasItems }}" hint-placeholder-val="{{ true }}"><p style=', '<sc-if value="{{ true }}"><p data-count-label style='],
    ['<sc-if value="{{ hasItems }}" hint-placeholder-val="{{ true }}">\n<section style="max-width:1240px;margin:0 auto;padding:28px 24px {{ bottomPad }}">', '<sc-if value="{{ true }}">\n<section data-cart-full hidden style="max-width:1240px;margin:0 auto;padding:28px 24px 0">'],
    ['<sc-if value="{{ isEmpty }}" hint-placeholder-val="{{ false }}">\n<section style=', '<sc-if value="{{ true }}">\n<section data-cart-empty hidden style='],
    ['<section style="max-width:1240px;margin:0 auto;padding:clamp(40px,6vw,72px) 24px {{ bottomPad2 }}">', '<section data-cross style="max-width:1240px;margin:0 auto;padding:clamp(40px,6vw,72px) 24px 72px">'],
    ['<sc-for list="{{ lines }}" as="it" hint-placeholder-count="3">', '<template data-line-tpl><sc-for list="{{ lines }}" as="it">'],
    ['        </sc-for>\n      </div>\n      <a href="All%20Products.dc.html"', '        </sc-for></template>\n      </div>\n      <a href="All%20Products.dc.html"'],
    ['<b style="font-weight:700">{{ subtotal }}</b>', '<b data-subtotal style="font-weight:700">{{ subtotal }}</b>'],
    ['<b style="font-weight:800;font-size:32px">{{ total }}</b>', '<b data-total style="font-weight:800;font-size:32px">{{ total }}</b>'],
    ['<b style="font-weight:800;font-size:24px">{{ total }}</b>', '<b data-total style="font-weight:800;font-size:24px">{{ total }}</b>'],
    ['<sc-if value="{{ promoOpen }}" hint-placeholder-val="{{ false }}">\n          <div style=', '<sc-if value="{{ true }}">\n          <div data-promo hidden style='],
    ['<sc-if value="{{ promoMsg }}" hint-placeholder-val="{{ false }}"><p style=', '<sc-if value="{{ true }}"><p data-promo-msg hidden style='],
    ['<a href="#" style="margin-top:20px;display:flex', '<a href="#" data-checkout style="margin-top:20px;display:flex'],
    ['<sc-if value="{{ showBar }}" hint-placeholder-val="{{ false }}">\n  <div style=', '<sc-if value="{{ true }}">\n  <div data-mobile-bar hidden style='],
    ['<a href="#" style="flex:1;display:flex;align-items:center;justify-content:center;gap:8px;height:50px', '<a href="#" data-checkout style="flex:1;display:flex;align-items:center;justify-content:center;gap:8px;height:50px'],
    // Cross-sell cards link to the category instead of adding a guessed product.
    ['<span style="font-weight:800;font-size:18px;margin-bottom:14px">{{ p.price }}</span>', '<span style="font-size:15px;color:#4A5A6C;margin-bottom:14px">{{ p.variant }}</span>'],
    ['<button onClick="{{ p.add }}" style="margin-top:auto;height:42px;', '<a href="{{ p.href }}" style="margin-top:auto;height:42px;display:flex;align-items:center;justify-content:center;'],
    ['cursor:pointer" style-hover="background:#0169B8;color:#fff">Add to Cart</button>', 'cursor:pointer" style-hover="background:#0169B8;color:#fff">Shop Now</a>'],
    // Ecwid's checkout runs in this container when the visitor checks out.
    ['<dc-import name="Footer"', '<div data-checkout-view hidden style="background:#fff"><main style="max-width:1240px;margin:0 auto;padding:28px 24px clamp(56px,8vw,96px)"><a href="cart.html" style="display:inline-block;font-weight:700;font-size:15px;margin-bottom:20px">&larr; Back to cart</a><div id="my-store-1805034"></div></main></div>\n<dc-import name="Footer"'],
  ],
  script: [
    ['name: p.name, price: this.money(p.price),', 'name: p.name, variant: p.variant, href: p.href, price: this.money(p.price),'],
  ],
};
const CART_TOKEN = [{ id: 'tpl', name: '', variant: '', price: 0, qty: 1, img: '', badge: 'Made in USA', href: '#' }];

// Blog posts: Previous / Next links under the article.
const postPatches = {
  template: [
    // Optional bold lead-in on a paragraph (["p", text, lead]) and table blocks (["table", { head, rows }]).
    ['<p style="margin:0 0 20px;font-size:19px;line-height:1.7;color:#2B3642">{{ b.text }}</p>', '<p style="margin:0 0 20px;font-size:19px;line-height:1.7;color:#2B3642"><sc-if value="{{ b.hasLead }}"><strong style="color:#111111">{{ b.lead }}</strong> </sc-if>{{ b.text }}</p>'],
    ['<sc-if value="{{ b.isOl }}"', `<sc-if value="{{ b.isTable }}"><div style="overflow-x:auto;margin:0 0 28px;border:1px solid #E3E8EE;border-radius:12px"><table style="width:100%;border-collapse:collapse;font-size:17px;line-height:1.5;color:#2B3642"><thead><tr style="background:#F5F7FA"><sc-for list="{{ b.head }}" as="h"><th scope="col" style="text-align:left;padding:12px 14px;font-weight:800;color:#111111;border-bottom:2px solid #E3E8EE">{{ h }}</th></sc-for></tr></thead><tbody><sc-for list="{{ b.rows }}" as="r"><tr><th scope="row" style="text-align:left;vertical-align:top;padding:12px 14px;font-weight:700;color:#111111;border-top:1px solid #E3E8EE">{{ r.first }}</th><sc-for list="{{ r.rest }}" as="c"><td style="vertical-align:top;padding:12px 14px;border-top:1px solid #E3E8EE">{{ c }}</td></sc-for></tr></sc-for></tbody></table></div></sc-if><sc-if value="{{ b.isOl }}"`],
    ['  </sc-for>\n</article></div>', `  </sc-for>
  <nav aria-label="More posts" style="display:flex;flex-wrap:wrap;gap:16px;margin-top:48px;padding-top:32px;border-top:1px solid #E3E8EE">
    <sc-if value="{{ hasPrev }}"><a href="{{ prev.href }}" rel="prev" style="flex:1 1 260px;display:flex;flex-direction:column;gap:8px;padding:20px 22px;background:#fff;border:2px solid #E3E8EE;border-radius:16px;color:#111111;box-shadow:0 2px 10px rgba(17,17,17,.05)" style-hover="border-color:#0169B8;color:#0169B8"><span style="font-weight:700;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#0169B8">&larr; Previous post</span><span style="font-style:italic;font-weight:900;font-size:19px;line-height:1.2;text-transform:uppercase;letter-spacing:-.01em">{{ prev.t }}</span></a></sc-if>
    <sc-if value="{{ hasNext }}"><a href="{{ next.href }}" rel="next" style="flex:1 1 260px;display:flex;flex-direction:column;align-items:flex-end;text-align:right;gap:8px;padding:20px 22px;background:#fff;border:2px solid #E3E8EE;border-radius:16px;color:#111111;box-shadow:0 2px 10px rgba(17,17,17,.05)" style-hover="border-color:#0169B8;color:#0169B8"><span style="font-weight:700;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#0169B8">Next post &rarr;</span><span style="font-style:italic;font-weight:900;font-size:19px;line-height:1.2;text-transform:uppercase;letter-spacing:-.01em">{{ next.t }}</span></a></sc-if>
  </nav>
</article></div>`],
  ],
  script: [
    ["isOl: b[0] === 'ol'", "isOl: b[0] === 'ol', isTable: b[0] === 'table', head: b[0] === 'table' ? b[1].head : [], rows: b[0] === 'table' ? b[1].rows.map(r => ({ first: r[0], rest: r.slice(1) })) : [], lead: b[2] || '', hasLead: !!b[2]"],
  ],
};

// Opt-in JSON-LD for blog posts that set "schema": true in blog-posts.json:
// BlogPosting, plus FAQPage built from the h3/p pairs under an "FAQ" h2. No Offer or price markup.
function postJsonLd(slug, post) {
  const url = `${SITE_URL}/blog/${slug}`;
  const faq = [];
  let inFaq = false;
  post.blocks.forEach((b, i) => {
    if (b[0] === 'h2') inFaq = /^(FAQ|Frequently asked questions)/i.test(b[1]);
    else if (inFaq && b[0] === 'h3' && post.blocks[i + 1] && post.blocks[i + 1][0] === 'p') faq.push([b[1], post.blocks[i + 1][1]]);
  });
  const img = post.img ? (/^https?:/.test(post.img) ? post.img : `${SITE_URL}/${post.img}`) : undefined;
  const org = { '@type': 'Organization', name: 'TAG-A-ROOM', url: `${SITE_URL}/` };
  const graph = [
    {
      '@type': 'BlogPosting', '@id': `${url}#article`, mainEntityOfPage: url, url, headline: post.title,
      description: post.metaDescription, datePublished: post.datePublished, dateModified: post.dateModified || post.datePublished,
      author: { '@type': 'Organization', name: post.author || 'TAG-A-ROOM', url: `${SITE_URL}/` }, publisher: org, inLanguage: 'en-US',
      ...(img ? { image: img } : {}),
    },
    {
      '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ];
  if (faq.length) graph.push({ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return { '@context': 'https://schema.org', '@graph': graph };
}

const config = { ecwidConfig: ECWID_CONFIG, ecwidStoreId: ECWID_STORE_ID, contactEndpoint: '/api/contact', turnstileSiteKey: '0x4AAAAAAFBNs42qga-3gTfJ', contactEmail: 'info@tagaroom.com', categoryPages: {} };

const MOVING_LABEL_SYSTEMS_SECTION = '<section aria-labelledby="movers-labels-heading" style="background:#F5F7FA;border-bottom:1px solid #E3E8EE;padding:clamp(40px,5.5vw,64px) 24px">\n  <div style="max-width:980px;margin:0 auto">\n    <h2 id="movers-labels-heading" style="margin:0 0 16px;font-style:italic;font-weight:900;font-size:clamp(26px,3.2vw,36px);line-height:1.15;text-transform:uppercase;letter-spacing:-.01em;color:#111111">Moving labels for movers: color-coded kits for moving companies</h2>\n    <p style="margin:0 0 28px;font-size:18px;line-height:1.68;color:#2B3642">Moving companies use our color-coded labels so every box shows which room it belongs in. Give each room a color, label as you pack, and your crew loads and unloads by color without stopping to read handwriting. Families moving with kids can give each child a color so their boxes are easy to spot. See <a href="/moving-with-kids-over-winter-break" style="font-weight:700;text-decoration:underline">moving with kids over winter break</a> for a simple way to include them. Order single packs to try it, or buy in bulk and ask about custom branded packs for your company.</p>\n\n    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:24px;margin:0 0 28px">\n      <div style="background:#fff;border:1px solid #E3E8EE;border-radius:16px;padding:24px">\n        <h3 style="margin:0 0 12px;font-weight:800;font-size:20px;color:#111111">Which kit for which job</h3>\n        <p style="margin:0 0 12px;font-size:16px;line-height:1.65;color:#2B3642">Start with the color-coded room labels, then add the extras your jobs call for. These are the products movers usually reach for:</p>\n        <ul style="margin:0 0 14px;padding-left:20px;font-size:16px;line-height:1.65;color:#2B3642">\n          <li style="margin-bottom:8px"><strong style="color:#111111">Moving Labels 140 Pack</strong> for color-coded room labeling on a full house.</li>\n          <li style="margin-bottom:8px"><strong style="color:#111111">Move Organizer 132 Count</strong> for sorting items before packing (move, pack, donate, trash).</li>\n          <li style="margin-bottom:8px"><strong style="color:#111111">Apartment Moving Labels 60 Count</strong> for apartments and smaller moves.</li>\n          <li style="margin-bottom:8px"><strong style="color:#111111">Packing Content Labels 190</strong> for writing down what\'s inside each box.</li>\n          <li style="margin-bottom:8px"><a href="/shop/alert-labels" style="font-weight:700;text-decoration:underline">Alert labels</a> for boxes that need extra care.</li>\n          <li><a href="/shop/color-coding-labels" style="font-weight:700;text-decoration:underline">Color coding labels</a> when you need more of a single color or want to color code beyond rooms.</li>\n        </ul>\n        <p style="margin:0 0 10px;font-size:16px;line-height:1.65;color:#2B3642">Room labels tell the crew where a box goes. <a href="/shop/box-content-labels" style="font-weight:700;text-decoration:underline">Box content labels</a> tell the customer what\'s in it. Most movers use both.</p>\n        <p style="margin:0;font-size:16px;line-height:1.65;color:#2B3642">See all the packs built for moving companies on the <a href="/shop/professional-movers" style="font-weight:700;text-decoration:underline">professional movers shop page</a>.</p>\n      </div>\n\n      <div style="display:flex;flex-direction:column;gap:24px">\n        <div style="background:#fff;border:1px solid #E3E8EE;border-radius:16px;padding:24px">\n          <h3 style="margin:0 0 12px;font-weight:800;font-size:20px;color:#111111">How crews use them</h3>\n          <ol style="margin:0 0 14px;padding-left:20px;font-size:16px;line-height:1.65;color:#2B3642">\n            <li style="margin-bottom:8px">Assign a color to each room or staging area at the start of the pack job.</li>\n            <li style="margin-bottom:8px">Label every box with its room color as it\'s packed, and add a content label if the customer wants one.</li>\n            <li style="margin-bottom:8px">Load the truck by color.</li>\n            <li>At the new place, unload straight to the matching room or staging area.</li>\n          </ol>\n          <p style="margin:0;font-size:16px;line-height:1.65;color:#2B3642">For a closer look at how movers run this on the job, read <a href="/blog/professional-movers-color-coded-labels-winter-moves" style="font-weight:700;text-decoration:underline">how professional movers use color-coded labels to speed up winter moves</a>.</p>\n        </div>\n\n        <div style="background:#fff;border:1px solid #E3E8EE;border-radius:16px;padding:24px">\n          <h3 style="margin:0 0 12px;font-weight:800;font-size:20px;color:#111111">Buying for a moving company</h3>\n          <p style="margin:0 0 12px;font-size:16px;line-height:1.65;color:#2B3642">Our store has quantity breaks at 10, 20, 50 and 100 packs, and custom branded packs start at 25 packs. If you want your logo on the labels for self-pack customers, or you need a custom or bulk order, <a href="/contact" style="font-weight:700;text-decoration:underline">contact us</a>. We\'re available Monday through Friday, 9:00 am to 4:00 pm Central Time.</p>\n          <p style="margin:0;font-size:16px;line-height:1.65;color:#2B3642">Want the full story on why movers switch to a label system? See <a href="/for/professional-movers" style="font-weight:700;text-decoration:underline">Tag-A-Room for professional movers</a>.</p>\n        </div>\n      </div>\n    </div>\n\n    <div style="background:#fff;border:1px solid #E3E8EE;border-radius:16px;padding:24px">\n      <h3 style="margin:0 0 16px;font-weight:800;font-size:20px;color:#111111">FAQ</h3>\n      <div style="display:flex;flex-direction:column;gap:16px">\n        <div>\n          <h4 style="margin:0 0 6px;font-weight:700;font-size:17px;color:#111111">What labels do professional movers use?</h4>\n          <p style="margin:0;font-size:16px;line-height:1.65;color:#2B3642">Most use color-coded room labels so the crew can load and unload by color, plus box content labels for what\'s inside and alert labels for boxes that need extra care.</p>\n        </div>\n        <div>\n          <h4 style="margin:0 0 6px;font-weight:700;font-size:17px;color:#111111">Can a moving company order color-coded kits in bulk?</h4>\n          <p style="margin:0;font-size:16px;line-height:1.65;color:#2B3642">Yes. Our store has quantity breaks at 10, 20, 50 and 100 packs, and custom branded packs start at 25 packs. Contact us for custom or bulk orders.</p>\n        </div>\n        <div>\n          <h4 style="margin:0 0 6px;font-weight:700;font-size:17px;color:#111111">What\'s the difference between room labels and box content labels?</h4>\n          <p style="margin:0;font-size:16px;line-height:1.65;color:#2B3642">Room labels use color to show which room a box goes to. Box content labels list what\'s inside. Room labels help the crew, and content labels help the customer unpack.</p>\n        </div>\n      </div>\n    </div>\n  </div>\n</section>\n';
const MOVING_LABEL_SYSTEMS_FAQ = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What labels do professional movers use?',
      acceptedAnswer: { '@type': 'Answer', text: "Most use color-coded room labels so the crew can load and unload by color, plus box content labels for what's inside and alert labels for boxes that need extra care." },
    },
    {
      '@type': 'Question',
      name: 'Can a moving company order color-coded kits in bulk?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. Our store has quantity breaks at 10, 20, 50 and 100 packs, and custom branded packs start at 25 packs. Contact us for custom or bulk orders.' },
    },
    {
      '@type': 'Question',
      name: "What's the difference between room labels and box content labels?",
      acceptedAnswer: { '@type': 'Answer', text: "Room labels use color to show which room a box goes to. Box content labels list what's inside. Room labels help the crew, and content labels help the customer unpack." },
    },
  ],
};

const COLOR_CODING_SECTION = "<section aria-labelledby=\"color-coding-guide\" style=\"background:#fff;padding:clamp(40px,6vw,72px) 24px\"><div style=\"max-width:860px;margin:0 auto\"><h2 id=\"color-coding-guide\" style=\"text-transform:uppercase;font-family:'Archivo',sans-serif;font-style:italic;font-weight:900;font-size:clamp(26px,3.6vw,38px);line-height:1.05;margin:32px 0 12px;letter-spacing:-.01em;color:#22344A;margin-top:0\">How Color Coding Labels Work</h2><p style=\"font-size:17px;line-height:1.7;margin:0 0 14px;color:#2B3A4A\">Color coding labels make it easy to see where each box belongs. Choose a color for each room in the new home, and put matching labels on boxes from that room. At the new home, boxes go to the room with the matching color, so movers and family members can sort boxes at a glance.</p><h2 style=\"text-transform:uppercase;font-family:'Archivo',sans-serif;font-style:italic;font-weight:900;font-size:clamp(26px,3.6vw,38px);line-height:1.05;margin:32px 0 12px;letter-spacing:-.01em;color:#22344A\">Choosing Colors for Each Room</h2><p style=\"font-size:17px;line-height:1.7;margin:0 0 14px;color:#2B3A4A\">Pick a different color for each room in the new home. Make a simple color key before you start packing: list each room and its color, and keep a copy at the old home and the new home. Share it with movers and helpers. Giving children their own color can help them find their boxes at the new home and feel part of the move.</p><h2 style=\"text-transform:uppercase;font-family:'Archivo',sans-serif;font-style:italic;font-weight:900;font-size:clamp(26px,3.6vw,38px);line-height:1.05;margin:32px 0 12px;letter-spacing:-.01em;color:#22344A\">Using Color Coding Labels on Moving Day</h2><p style=\"font-size:17px;line-height:1.7;margin:0 0 14px;color:#2B3A4A\">Place labels where they are easy to see on each box. If boxes are stacked, put labels on the side as well as the top so colors show when boxes are stacked.</p><h2 style=\"text-transform:uppercase;font-family:'Archivo',sans-serif;font-style:italic;font-weight:900;font-size:clamp(26px,3.6vw,38px);line-height:1.05;margin:32px 0 12px;letter-spacing:-.01em;color:#22344A\">Color Coding for Movers, Offices and Restoration</h2><p style=\"font-size:17px;line-height:1.7;margin:0 0 14px;color:#2B3A4A\">Professional movers and move managers can use color coding to direct boxes quickly, especially on larger moves with many rooms. Office moves often need boxes sorted by department or floor, so color coding labels can mark each department. Restoration companies sorting contents after damage, and apartment teams handling turnovers, can use color coding to keep items grouped. If some boxes go into storage, label them clearly so they are easy to find later.</p><h2 style=\"text-transform:uppercase;font-family:'Archivo',sans-serif;font-style:italic;font-weight:900;font-size:clamp(26px,3.6vw,38px);line-height:1.05;margin:32px 0 12px;letter-spacing:-.01em;color:#22344A\">Combine With Other Labels</h2><p style=\"font-size:17px;line-height:1.7;margin:0 0 14px;color:#2B3A4A\">Box content labels list what is inside each box. Room labels name the destination. Color coding adds a quick visual cue that works with both. Color coding labels are part of the TAG-A-ROOM line of moving labels, which also includes box content labels, alert labels, shipping labels and office labels. TAG-A-ROOM ships nationally.</p><h2 style=\"text-transform:uppercase;font-family:'Archivo',sans-serif;font-style:italic;font-weight:900;font-size:clamp(26px,3.6vw,38px);line-height:1.05;margin:32px 0 12px;letter-spacing:-.01em;color:#22344A\">Color Coding Label Questions</h2><h3 style=\"font-size:19px;font-weight:700;margin:20px 0 6px;color:#22344A\">What are color coding labels used for?</h3><p style=\"font-size:17px;line-height:1.7;margin:0 0 14px;color:#2B3A4A\">They mark boxes by room so items are easy to sort during a move.</p><h3 style=\"font-size:19px;font-weight:700;margin:20px 0 6px;color:#22344A\">How many colors do I need?</h3><p style=\"font-size:17px;line-height:1.7;margin:0 0 14px;color:#2B3A4A\">Use one color for each room you want to mark. Larger homes may use more colors.</p><h3 style=\"font-size:19px;font-weight:700;margin:20px 0 6px;color:#22344A\">Do color coding labels work with other moving labels?</h3><p style=\"font-size:17px;line-height:1.7;margin:0 0 14px;color:#2B3A4A\">Yes. They can be paired with box content and room labels.</p><h3 style=\"font-size:19px;font-weight:700;margin:20px 0 6px;color:#22344A\">Do you ship nationwide?</h3><p style=\"font-size:17px;line-height:1.7;margin:0 0 14px;color:#2B3A4A\">Yes. TAG-A-ROOM is e-commerce and ships nationally.</p></div></section>\n\n";

function shopPages() {
  const d = readDesign(fileURLToPath(new URL('../design/All Products.dc.html', import.meta.url)));
  const script = patch(d.script, shopPatches.script);
  return SHOP.map(s => {
    const v = evalVals(script, { props: { slug: s.slug } });
    // Ecwid category id → its official page, so store navigation lands on the designed page.
    if (v.catId) config.categoryPages[v.catId] = s.out;
    const isMovingLabelSystems = s.slug === 'moving-label-systems';
    const isColorCoding = s.slug === 'color-coding-labels';
    const patches = isMovingLabelSystems
      ? { ...shopPatches, template: [...shopPatches.template, ['<main id="store"', MOVING_LABEL_SYSTEMS_SECTION + '<main id="store"']] }
      : isColorCoding
      ? { ...shopPatches, template: [...shopPatches.template, ['<!-- CTA band -->', COLOR_CODING_SECTION + '<!-- CTA band -->']] }
      : shopPatches;
    return {
      design: 'All Products', out: s.out,
      // LAG-1207-TAR (L554): titles and meta from the queue line
      title: ({'all':'Moving Labels and Packs | Tag-A-Room','moving-label-systems':'Moving Label Systems for Home and Crews','color-coding-labels':'Color-Coded Moving Labels | Tag-A-Room','marketing-gifts':'Custom Moving Label Gifts for Realtors','professional-movers':'Moving Labels for Professional Movers'})[s.slug] || T(v.title),
      description: ({'all':'Color-coded moving labels, custom packs, and kits for movers, realtors, and families. Order online or ask about bulk pricing.','moving-label-systems':'Room-by-room label systems that keep boxes organized on moving day. Shop packs for homes, apartments, and professional crews.','color-coding-labels':'Color-coded labels that mark each room so boxes land in the right place. Packs for families, apartments, and moving companies.','marketing-gifts':'Custom-branded moving label packs that make a practical closing or loan-approval gift. Ask about bulk and logo options.','professional-movers':'Label packs built for moving crews, from room labels to alert packs. Ask about bulk pricing for your company.'})[s.slug] || v.tagline,
      jsonLd: isMovingLabelSystems
        ? { '@context': 'https://schema.org', '@graph': [TAR_ORG, MOVING_LABEL_SYSTEMS_FAQ] }
        : TAR_ORG,
      props: { slug: s.slug }, state: { featured: [FEATURED_TOKEN] }, patches, scripts: ['js/shop.js'], ecwid: 'eager',
    };
  });
}

function list() {
  const pages = [
    home,
    ...shopPages(),
    { design: 'Cart', out: 'cart.html', title: T('Your Cart'), scripts: ['js/cart.js'], ecwid: 'eager', patches: cartPatches,
      state: { items: CART_TOKEN },
      description: 'Review your TAG-A-ROOM® cart. Free shipping on all orders; checkout is secure.' },
    { design: 'About Us', out: 'about.html', jsonLd: TAR_ORG, title: T('About Us'),
      description: 'TAG-A-ROOM®: the original color-coded moving and storage label system, built by a mover, supporting veterans and trusted nationwide.' },
    { design: 'Label Benefits', out: 'label-benefits.html', title: T('Label Benefits'),
      description: 'Color-coded labels tell movers exactly where every box goes, so unloading is faster, less gets lost and moving day is calmer.' },
    { design: 'Label Templates', out: 'label-templates.html', title: 'Moving Label Templates | Tag-A-Room',
      description: 'Printable label templates and ready-made packs for rooms, fragile items, and inventory. Start with a pack or a custom logo.' },
  ];
  for (const a of AUDIENCES) {
    const d = readDesign(fileURLToPath(new URL(`../design/${a.design}.dc.html`, import.meta.url)));
    const data = evalVals(d.script).data;
    // Audience pages with a store category show that category's live products.
    const store = data.storeCat ? { scripts: ['js/audience-store.js'], ecwid: 'eager', helmetFrom: ['All Products'] } : {};
    // Optional per-page overrides in the design data: metaTitle, metaDescription, and a faq list (FAQPage JSON-LD).
    const jsonLd = (data.faq || []).length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: data.faq.map(([q, an]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: an } })) } : null;
    const previewMeta = {
      'for/move-managers.html': ['Moving Labels for Move Managers', 'Color-coded packs and custom labels for move managers who need a simple system their clients can follow.'],
    }[a.out];
    pages.push({ design: a.design, out: a.out, title: previewMeta ? previewMeta[0] : (data.metaTitle || T(a.design)), description: previewMeta ? previewMeta[1] : (data.metaDescription || data.sub), jsonLd, ...store });
  }

  pages.push({
    design: 'Contact Us', out: 'contact.html', jsonLd: TAR_ORG, title: T('Contact Us'), scripts: ['js/contact.js'],
    description: 'Questions about TAG-A-ROOM labels, bulk pricing or custom branding? Call (210) 564-0147 or send our San Antonio team a message.',
    patches: { template: [
      // FAQ links go to this site's policy pages; open them in the same tab.
      ['<a href="{{ q.href }}" target="_blank" style="font-weight:700;text-decoration:underline">', '<a href="{{ q.href }}" style="font-weight:700;text-decoration:underline">'],
      // Render the success message, error line and FAQ answers hidden; contact.js reveals them.
      ['<sc-if value="{{ sent }}" hint-placeholder-val="{{ false }}">\n        <div style="text-align:center', '<sc-if value="{{ true }}">\n        <div data-form-sent hidden style="text-align:center'],
      ['<sc-if value="{{ notSent }}" hint-placeholder-val="{{ true }}">', '<sc-if value="{{ true }}">'],
      ['<sc-if value="{{ hasErr }}" hint-placeholder-val="{{ false }}"><p style=', '<sc-if value="{{ true }}"><p data-form-error hidden style='],
      ['<sc-if value="{{ q.open }}" hint-placeholder-val="{{ false }}">\n          <p style=', '<sc-if value="{{ true }}">\n          <p data-faq-answer hidden style='],
      ['<path d="M12 5v14" style="{{ q.vstyle }}">', '<path d="M12 5v14" data-faq-v>'],
    ] },
  });

  pages.push({
    design: 'Gallery', out: 'gallery.html', title: T('Gallery'), scripts: ['js/gallery.js'], state: { i: 0 },
    description: 'Photos of TAG-A-ROOM color-coded moving labels in real moves, warehouses and stores.',
    patches: { template: [
      ['<sc-if value="{{ lbOpen }}" hint-placeholder-val="{{ false }}">\n  <div onClick="{{ close }}"', '<sc-if value="{{ lbOpen }}">\n  <div data-lightbox hidden role="dialog" aria-modal="true" aria-label="Photo viewer" onClick="{{ close }}"'],
      ['<div role="img" aria-label="Gallery photo" style="{{ lbStyle }}">', '<div role="img" aria-label="Gallery photo" data-lb-img style="{{ lbStyle }}">'],
      ['<span style="position:absolute;bottom:16px', '<span data-lb-count style="position:absolute;bottom:16px'],
    ] },
  });

  pages.push({
    design: 'Moving Tips', out: 'moving-tips.html', title: T('Moving Tips'), scripts: ['js/tips.js'],
    description: 'Short how-to videos from professional movers: planning, labeling, packing, loading and moving big items.',
    patches: { template: [
      ['<sc-for list="{{ groups }}" as="g" hint-placeholder-count="5">\n    <div>', '<sc-for list="{{ groups }}" as="g" hint-placeholder-count="5">\n    <div data-group="{{ g.name }}">'],
    ] },
  });

  // Blog index: one static page per 9 posts.
  const posts = JSON.parse(fs.readFileSync(new URL('../design/blog-posts.json', import.meta.url), 'utf8'));
  const imgs = Object.fromEntries(Object.entries(posts).filter(([, p]) => p.img).map(([k, p]) => [k, p.img]));
  const blogPages = Math.ceil(Object.keys(posts).length / 9);
  for (let pg = 1; pg <= blogPages; pg++) {
    pages.push({
      design: 'Blog', out: pg === 1 ? 'blog.html' : `blog-${pg}.html`, title: T(pg === 1 ? 'Blog' : `Blog – Page ${pg}`),
      description: `Moving tips, packing guides and color-coded labeling advice from the TAG-A-ROOM team.${pg === 1 ? '' : ` Page ${pg} of ${blogPages}.`}`,
      state: { pg, imgs },
      patches: {
        template: [
          ['<button onClick="{{ g.go }}" aria-label="Page {{ g.n }}" style="', '<a href="{{ g.href }}#posts" aria-label="Page {{ g.n }}" style="display:inline-flex;align-items:center;justify-content:center;'],
          ['>{{ g.n }}</button>', '>{{ g.n }}</a>'],
        ],
        script: [
          ['go: () =>', "href: i === 0 ? 'Blog.dc.html' : 'blog-' + (i + 1) + '.html', go: () =>"],
          // Newer posts (newest first), ahead of the design's original list.
          ['    const A = [\n', "    const A = [\n      ['professional-movers-color-coded-labels-winter-moves', 'How Professional Movers Use Color-Coded Labels to Speed Up Winter Moves', 'Short days and wet driveways punish unclear box markings. How moving crews use color-coded labels to load by color and unload straight to the right room.', 'Moving Tips'],\n      ['winter-pack-outs-after-burst-pipes-labeling-contents', 'Winter Pack-Outs After Burst Pipes: Labeling Contents for Restoration Jobs', 'When frozen or burst pipes force a contents pack-out, color-coded room labels, content labels, and alert labels keep inventory straight to move-back.', 'Moving Tips'],\n      ['packing-holiday-decorations-so-next-year-is-easy', 'Packing Holiday Decorations So Next Year Is Easy', 'Packing holiday decorations this week? Use box content labels so next year you can find the lights, ornaments, and wrapping without opening every box.', 'Moving Tips'],\n      ['year-end-office-moves-labeling-desks-it-files', 'Office Move Labels: How to Label Desks, IT and Files', 'Office move labels that work: how to label desks, IT and files, plus what the moving crew needs to see, so Monday in the new space starts on time.', 'Moving Tips'],\n      ['moving-in-winter-tips-color-coded-packing-plan', 'Moving in Winter: A Color-Coded Packing Plan for Snowy Move Days', 'Snow, slush and short days make winter moves harder. A simple color-coded packing plan that keeps boxes organized, dry and fast to unload.', 'Moving Tips'],\n      ['loan-approval-borrower-gift', 'The Best Borrower Gift Comes at Loan Approval, Not Closing', 'Why lenders give a moving kit at loan approval, not at the closing table.', 'Mortgage Companies'],\n"],
        ],
      },
    });
  }

  // One static page per post (the design loads them at runtime from blog-posts.json).
  // Policy pages share PolicyLayout (src/policy.mjs); no CTA band.
  for (const pol of [storePolicies, shippingPolicy, returnPolicy]) {
    pages.push({
      out: pol.out, title: pol.pageTitle, description: pol.description, scripts: ['js/policy.js'],
      render: ({ renderComponent }) => policyPage(pol, { footer: renderComponent('Footer', { patches: footerPatches }) }),
    });
  }

  // Previous / Next follow the blog listing's order (newest first).
  const order = Object.entries(posts);
  const near = i => (order[i] ? { href: POST(order[i][0]), t: order[i][1].title } : null);
  order.forEach(([slug, post], i) => {
    const first = post.blocks.find(b => b[0] === 'p');
    const prev = near(i - 1), next = near(i + 1);
    pages.push({
      design: 'Blog Post', out: `blog/${slug}.html`, title: post.metaTitle || T(post.title), image: post.img, ogType: 'article',
      description: post.metaDescription || (first ? first[1].slice(0, 155).replace(/\s+\S*$/, '') + '…' : ''),
      jsonLd: post.schema ? postJsonLd(slug, post) : null,
      state: { post, slug, loaded: true },
      extraVals: { prev, next, hasPrev: !!prev, hasNext: !!next },
      patches: postPatches,
    });
  });
  // Moving Coach (old /moving-coach/ page; printed QR cards link to it).
  pages.push({
    out: coach.out, title: coach.title, description: coach.description,
    render: ({ renderComponent }) => coachPage(coach, { footer: renderComponent('Footer', { patches: footerPatches }) }),
  });
  // Moving company partner pages (old URLs; each company's QR labels point at its page).
  for (const c of companies) {
    pages.push({
      out: c.out, title: c.title, description: c.description,
      render: ({ renderComponent }) => coachPage(c, { footer: renderComponent('Footer', { patches: footerPatches }) }),
    });
  }
  // Guide pages (long-form how-tos at the site root).
  for (const g of [storageUnitLabels, seniorMoveManagers, numberedBoxInventory, movingWithKidsWinterBreak]) {
    pages.push({
      out: g.out, title: g.title, description: g.description, image: g.image, jsonLd: guideJsonLd(g),
      render: ({ renderComponent }) => guidePage(g, { footer: renderComponent('Footer', { patches: footerPatches }) }),
    });
  }
  // Partner offer posts (old URLs at the site root).
  const offers = offerPages();
  pages.push(...offers);
  // Sitemap: every page above, grouped like the site navigation.
  const [products, benefits, , about] = NAV;
  const sitemapGroups = [
    { t: 'Main Pages', href: 'index.html', links: [['Home', 'index.html'], ['About Us', 'about.html'], ['Contact Us', 'contact.html'], ['Your Cart', 'cart.html']] },
    { t: 'Products', href: products.href, links: [...products.groups[0], ...products.groups[1]] },
    { t: 'Shop by Industry', href: products.href, links: products.groups[2] },
    { t: 'Label Benefits', href: benefits.href, links: benefits.groups.flat() },
    { t: 'Resources', href: about.href, links: [['Label Templates', 'label-templates.html'], ['Moving Tips', 'moving-tips.html'], ['Gallery', 'gallery.html'], ['Blog', 'blog.html'], ['Moving Coach', coach.out], ['Storage Unit Labels', storageUnitLabels.out], ['Senior Move Managers', seniorMoveManagers.out], ['Box Inventory Labels', numberedBoxInventory.out], ['Moving With Kids', movingWithKidsWinterBreak.out]] },
    { t: 'Moving Coach Partners', href: coach.out, links: companies.map(c => [c.partners[0].name, c.out]) },
    { t: 'Special Offers', href: 'blog.html', links: offers.map(o => [o.state.post.title, o.out]) },
    { t: 'Policies', href: 'policies.html', links: [storePolicies, shippingPolicy, returnPolicy].map(p => [p.title, p.out]) },
    { t: 'Blog Posts', href: 'blog.html', wide: true, links: Object.entries(posts).map(([slug, p]) => [p.title, `blog/${slug}.html`]) },
  ];
  const listed = new Set(sitemapGroups.flatMap(g => g.links.map(l => l[1])));
  const unlisted = pages.map(p => p.out).filter(o => !listed.has(o) && !/^blog-\d+\.html$/.test(o));
  if (unlisted.length) throw new Error(`Pages missing from the sitemap: ${unlisted.join(', ')}`);
  pages.push({
    out: 'sitemap.html', title: 'Sitemap | TAG-A-ROOM®',
    description: 'Every page on the TAG-A-ROOM® website: products, industries, label benefits, resources, blog posts and policies.',
    render: ({ renderComponent }) => sitemapPage(sitemapGroups, { footer: renderComponent('Footer', { patches: footerPatches }) }),
  });
  // Cloudflare Pages serves 404.html, with a 404 status, for any path that isn't a page or file.
  pages.push({
    out: '404.html', title: 'Page Not Found | TAG-A-ROOM®', noindex: true, rootAbsolute: true,
    description: 'This page is not on the TAG-A-ROOM® website. Shop color-coded moving labels or find a page in the sitemap.',
    render: ({ renderComponent }) => notFoundPage({ footer: renderComponent('Footer', { patches: footerPatches }) }),
  });
  return pages;
}

export const PAGES = {
  list,
  footerPatches,
  config,
};
