// Approved visible FAQs and their matching structured data.
import { esc } from './lib/dc.mjs';

const FAQS = {
  "index.html": [
    [
      "How do TAG-A-ROOM labels help movers put boxes in the right room?",
      "TAG-A-ROOM uses one color code that every mover on the crew can follow at a glance. Put door ID labels on each doorway at the new home so movers can match boxes to rooms."
    ],
    [
      "Can I buy TAG-A-ROOM labels if I'm moving my own home?",
      "Yes. You can choose Buy for My Home, and there's a separate category for DIY movers. There are also professional packs for businesses."
    ],
    [
      "Who uses TAG-A-ROOM?",
      "Moving, mortgage and real estate teams use our labels. We also have packs for restoration companies, move managers, apartments and property managers, and people doing their own moves."
    ],
    [
      "How do I order custom or bulk labels?",
      "Contact us if you need a custom or bulk order. You'll find the Contact us link on this page."
    ]
  ],
  "10-off-moving-supplies/index.html": [
    [
      "What's the discount on this page?",
      "This post, dated April 25, 2022, lists 10% off moving supplies from TAG-A-ROOM. For current offer details, call TAG-A-ROOM at (210) 564-0147."
    ],
    [
      "What is TAG-A-ROOM?",
      "TAG-A-ROOM is the original color-coded moving and storage label system. Our labels are color-coded and made in the USA."
    ],
    [
      "Can I buy these labels for my own move?",
      "Yes. Choose Buy for My Home if you're moving yourself, or Shop Professional Packs if you're buying for a business."
    ]
  ],
  "50-00-off-ship-n-crate/index.html": [
    [
      "Where do I get labels for packing my move?",
      "You can buy TAG-A-ROOM color-coded labels with Buy for My Home. If you're buying for a moving business, choose Shop Professional Packs."
    ]
  ],
  "50-off-moving-services/index.html": [
    [
      "How do I find out if the discount is still available?",
      "For current offer details, call TAG-A-ROOM at (210) 564-0147."
    ],
    [
      "Can I buy moving labels from TAG-A-ROOM?",
      "Yes. Buy for My Home is for people buying labels for their own move, and Shop Professional Packs is for businesses. Our color-coded labels are made in the USA."
    ]
  ],
  "about.html": [
    [
      "How did TAG-A-ROOM start?",
      "More than 30 years ago, the owner of a moving company in San Antonio, Texas wanted a better way to set his business apart. He created a color-coded label system for boxes and furniture, and that became TAG-A-ROOM."
    ],
    [
      "How do color-coded labels save time on moving day?",
      "There's a color for every room, so everyone can follow the same system. Keeping boxes and furniture organized cuts down on misplaced items, and you'll load and unload faster."
    ],
    [
      "Does TAG-A-ROOM ship nationwide?",
      "Yes. We started with one moving company in San Antonio and now ship nationwide."
    ],
    [
      "Is TAG-A-ROOM only for moving companies?",
      "No. We also serve move managers, mortgage companies, realtors, retail outlets and families."
    ]
  ],
  "dd-moving-and-storage/index.html": [
    [
      "How does TAG-A-ROOM help with a move?",
      "We make color-coded moving and storage labels, so you don't have to rely on hard-to-read handwriting or dried-out markers to show where your boxes go."
    ]
  ],
  "house-and-carpet-cleaning/index.html": [
    [
      "How much is the cleaning discount?",
      "This post from April 26, 2022 doesn't list a discount amount or price. For current offer details, call TAG-A-ROOM at (210) 564-0147."
    ],
    [
      "Where can I get labels for packing my house?",
      "TAG-A-ROOM sells color-coded moving labels made in the USA. Choose Buy for My Home for your own move or Shop Professional Packs for a business."
    ]
  ],
  "moving-coach/index.html": [
    [
      "What is TAG-A-ROOM Moving Coach?",
      "Moving Coach brings together companies that can help with your move. Our partners on this page offer moving, shipping and crating, and help sorting through a family's belongings."
    ],
    [
      "How can I get 10% off TAG-A-ROOM labels through a mover?",
      "Customers of our referral partners get 10% off TAG-A-ROOM labels. These referral partners are movers and move managers who use TAG-A-ROOM to keep moves organized."
    ],
    [
      "How does my moving company get listed as a referral partner?",
      "If you're a mover or a move manager, add the organized moving page to your website and contact TAG-A-ROOM. We'll set you up with your own discount code and a listing."
    ]
  ],
  "moving-tips.html": [
    [
      "When should I start packing for a move?",
      "Start a few weeks ahead with the rooms you use least. Before you pack, sell, donate or throw away what you don't need, because fewer boxes means a cheaper move."
    ],
    [
      "Where should I put labels on moving boxes?",
      "Label the sides of your boxes, not just the top. Use the color for the room each box is going to, and mark fragile boxes clearly."
    ],
    [
      "How will movers know which room each box goes in?",
      "Tag each doorway at your new home with the matching color. Your movers can then match the label on each box to the right room."
    ],
    [
      "What should be in my essentials box?",
      "Put everything you'll need on your first night in the new home in one essentials box. Before moving day, also back up your electronics."
    ],
    [
      "How do I pack heavy items?",
      "Pack heavy items in small boxes so they're easier to lift. Pack one room at a time and finish each room before you move on to the next."
    ]
  ]
};

export function addPageFaqs(out, body, jsonLd) {
  const faqs = FAQS[out];
  if (!faqs) return { body, jsonLd };
  if (JSON.stringify(jsonLd || {}).includes('"FAQPage"') || /id="faq"/.test(body)) {
    throw new Error('Existing FAQ on ' + out);
  }
  const section = '<section id="faq" aria-labelledby="faq-heading" style="background:#fff;color:#111111;font-family:\'Archivo\',system-ui,sans-serif;padding:clamp(48px,6vw,80px) 24px">' +
    '<div style="max-width:800px;margin:0 auto">' +
    '<h2 id="faq-heading" style="text-transform:uppercase;font-style:italic;font-weight:900;font-size:clamp(28px,4vw,42px);line-height:1.05;margin:0 0 24px;letter-spacing:-.01em;text-align:center">Frequently Asked Questions</h2>' +
    faqs.map(([q, a]) => '<div style="border-top:1px solid #E3E8EE;padding:20px 0"><h3 style="font-weight:800;font-size:20px;line-height:1.25;margin:0 0 8px">' + esc(q) + '</h3><p style="margin:0;font-size:17px;line-height:1.6;color:#4A5A6C">' + esc(a) + '</p></div>').join('') +
    '</div></section>\n';
  const cta = body.lastIndexOf('<section style="position:relative;background:#0169B8;color:#fff;overflow:hidden">');
  const at = cta >= 0 ? cta : body.indexOf('<footer');
  if (at < 0) throw new Error('No FAQ insertion point on ' + out);
  const node = {
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  let next;
  if (!jsonLd) {
    next = { '@context': 'https://schema.org', ...node };
  } else {
    const { '@context': context = 'https://schema.org', ...existing } = jsonLd;
    const graph = existing['@graph'] || [existing];
    next = { '@context': context, '@graph': [...graph, node] };
  }
  return { body: body.slice(0, at) + section + body.slice(at), jsonLd: next };
}
