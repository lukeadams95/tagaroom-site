// In-body internal links, applied to the rendered page body (copy unchanged).
// Each entry: [exact existing sentence, anchor text inside it, target page].
// The build fails if a sentence is missing or appears more than once, so a
// copy change in the design can't silently drop or misplace a link.
// Targets use the design's page paths; relocate()/cleanLinks() turn them
// into the site's clean relative URLs.
import { esc } from './lib/dc.mjs';

export const IN_BODY_LINKS = {
  // CP-104 (Dec 8, 2026): link to the professional movers winter blog
  // L510 (Dec 24, 2026): link existing "moving labels" words to the moving label systems page
  'blog/why-labeling-boxes-by-room-makes-your-move-faster-and-easier.html': [
    ["Using Tag-A-Room's color-coded moving labels is the easiest way", "moving labels", "shop/moving-label-systems.html"],

    ["For professional movers, the labeling system helps them do their job more efficiently, ensuring everything is in its place when they finish unloading.", "professional movers", "blog/professional-movers-color-coded-labels-winter-moves.html"],
  ],
  // CP-104 (Dec 8, 2026): in-body links of the new professional movers winter post
  'blog/professional-movers-color-coded-labels-winter-moves.html': [
    ["Color tells the crew where the box goes. Box Content Labels tell the customer what's in it when they unpack.", "Box Content Labels", "shop/box-content-labels.html"],
    ["Color Coding Labels are bright room colors a crew can read from across the house.", "Color Coding Labels", "shop/color-coding-labels.html"],
    ["Alert Labels cover the boxes that need different handling: open first, do not load, fragile, caution.", "Alert Labels", "shop/alert-labels.html"],
    ["If you'd like to talk about custom branded packs or a bulk order, contact us.", "contact us", "contact.html"],
    ["If you're setting up a color-coded process for your crews, start with our professional mover packs.", "professional mover packs", "shop/professional-movers.html"],
    ["Moving Label Systems are the complete color-coded system for labeling every room, box, and item once.", "Moving Label Systems", "shop/moving-label-systems.html"],
    // (The first "Color Coding Labels" here is already linked by the entry above once rendered; match the next two.)
    [", Box Content Labels, and Alert Labels separately.", "Box Content Labels", "shop/box-content-labels.html"],
    ["You can also pick up Color Coding Labels,", "Color Coding Labels", "shop/color-coding-labels.html"],
    ["and Alert Labels separately.", "Alert Labels", "shop/alert-labels.html"],
    ["For more on how TAG-A-ROOM works for moving companies, see our page for professional movers.", "for professional movers", "for/professional-movers.html"],
    ["If you want a homeowner-facing version of this to share with self-pack customers, send them our winter moving color-coded packing plan.", "winter moving color-coded packing plan", "blog/moving-in-winter-tips-color-coded-packing-plan.html"],
    ["Yes. We make custom branded packs. Contact us to talk about a custom or bulk order.", "Contact us", "contact.html"],
    ["Shop mover packs or contact us about custom branded packs.", "Shop mover packs", "shop/professional-movers.html"],
    ["or contact us about custom branded packs.", "contact us", "contact.html"],
  ],
  // CP-204 (Dec 7, 2026): links to the moving-with-kids page
  'blog/moving-tip-essentials-box.html': [
    ["everything you need for your first night and morning in your new space.", "first night", "moving-with-kids-over-winter-break.html"],
  ],
  'for/diy-families.html': [
    ["A calmer move for the whole family.", "whole family", "moving-with-kids-over-winter-break.html"],
  ],
  'blog/winter-pack-outs-after-burst-pipes-labeling-contents.html': [
    // IL-1207-TAR: storage unit -> /storage-unit-labels
    ["a garage, a truck, a storage unit, a cleaning facility", "storage unit", "storage-unit-labels.html"],
    ["n Box Content Labels, ", "Box Content Labels", "shop/box-content-labels.html"],
    ["e Alert Labels f", "Alert Labels", "shop/alert-labels.html"],
    ["f our restoration companies page,", "restoration companies", "for/restoration-companies.html"],
    [" Color Coding Labels ", "Color Coding Labels", "shop/color-coding-labels.html"],
    [" Box Content Labels ", "Box Content Labels", "shop/box-content-labels.html"],
    ["Alert Labels m", "Alert Labels", "shop/alert-labels.html"],
    [" Moving Label Systems ", "Moving Label Systems", "shop/moving-label-systems.html"],
    ["n our restoration companies page.", "restoration companies", "for/restoration-companies.html"],
    ["h Color Coding Labels, ", "Color Coding Labels", "shop/color-coding-labels.html"],
    [" Alert Labels,", "Alert Labels", "shop/alert-labels.html"],
    [" Moving Label Systems.", "Moving Label Systems", "shop/moving-label-systems.html"],
    ["e our restoration companies page ", "restoration companies", "for/restoration-companies.html"],
    ["e restoration companies p", "restoration companies", "for/restoration-companies.html"],
    ["p Color Coding Labels, ", "Color Coding Labels", "shop/color-coding-labels.html"],
    [" Alert Labels.", "Alert Labels", "shop/alert-labels.html"],
  ],
  'for/restoration-companies.html': [
    ["Pack-outs involve multiple techs, storage and long timelines.", "Pack-outs", "blog/winter-pack-outs-after-burst-pipes-labeling-contents.html"],
  ],
  'blog/packing-holiday-decorations-so-next-year-is-easy.html': [
    ["TAG-A-ROOM box content labels are made for that.", "box content labels", "shop/box-content-labels.html"],
    ["Shop box content labels", "Shop box content labels", "shop/box-content-labels.html"],
    ["If you're labeling boxes that are going into a storage unit for a move or a longer hold, we already have a page on color-coded storage unit labels.", "color-coded storage unit labels", "storage-unit-labels.html"],
    ["That page is about storage unit labels for boxes going into a storage unit.", "storage unit labels", "storage-unit-labels.html"],
    ["Color coding labels help you see the group from across the garage.", "Color coding labels", "shop/color-coding-labels.html"],
    ["You can shop box content labels and", "shop box content labels", "shop/box-content-labels.html"],
    ["and color coding labels on the site.", "color coding labels", "shop/color-coding-labels.html"],
    ["If you need a custom or bulk order, contact us.", "contact us", "contact.html"],
    ["Use box content labels and be specific: what's inside, where it belongs, and whether it's fragile.", "box content labels", "shop/box-content-labels.html"],
    ["Color coding labels mark the category so you can find the right stack.", "Color coding labels", "shop/color-coding-labels.html"],
    ["If you're packing holiday decorations this week, shop box content labels and add", "shop box content labels", "shop/box-content-labels.html"],
    ["and add color coding labels if you want the stacks easy to spot.", "color coding labels", "shop/color-coding-labels.html"],
  ],
  'for/move-managers.html': [
    ['See our page for senior move managers if the job is a downsizing or senior transition.', 'senior move managers', 'for/senior-move-managers.html'],
  ],
  'label-templates.html': [
    ['Custom Branded Packs and bulk packs are available for movers, realtors and businesses.', 'movers', 'shop/professional-movers.html'],
  ],
  // October 2026 internal-linking pass
  'blog/the-stress-free-move-why-color-coded-labels-are-a-game-changer-for-your-new-home.html': [
    ["There's a reason color-coded moving labels are recommended by professional movers.", 'moving labels', 'shop/moving-label-systems.html'],
    ['Color-coded moving labels simplify the process, reduce stress, and save you time and money.', 'Color-coded', 'shop/color-coding-labels.html'],
  ],
  'about.html': [
    ["The original color-coded moving and storage label system, created to answer moving's biggest question: \u201cWhere does it go?\u201d", 'label system', 'shop/moving-label-systems.html'],
    ['He created a color-coded label system that kept boxes and furniture organized, cut down on misplaced items and saved customers time and money.', 'color-coded label', 'shop/color-coding-labels.html'],
  ],
  'for/professional-movers.html': [
    // CP-104 (Dec 8, 2026): link to the professional movers winter blog
    ["Unclear box markings slow crews down, cause boxes to be moved twice and lead to customer complaints and callbacks.", "slow crews down", "blog/professional-movers-color-coded-labels-winter-moves.html"],
    ['Label systems for professional movers, straight from our store.', 'Label systems', 'shop/moving-label-systems.html'],
  ],
  'blog/moving-tip-label-strategically.html': [
    ['Now, think about the alternative: not using color-coded labels.', 'color-coded labels', 'shop/moving-label-systems.html'],
  ],
  'blog/complete-interstate-moving-checklist-2026.html': [
    ['Next, implementing the Tag-A-Room color-coding strategy can greatly reduce confusion during the move.', 'color-coding', 'shop/color-coding-labels.html'],
  ],
  // L510 (Dec 24, 2026): link existing "moving labels" words to the moving label systems page
  'blog/simplify-your-home-downsizing-journey-with-tag-a-room-moving-labels.html': [
    ["Tag-A-Room Moving Labels are your ultimate tool for staying organized", "Tag-A-Room Moving Labels", "shop/moving-label-systems.html"],

    ["Each color coded label corresponds to a specific room or category, so you'll always know exactly where your items belong.", 'color coded label', 'shop/color-coding-labels.html'],
  ],
  'blog/handling-with-care-the-art-of-protecting-fragile-items-during-your-move.html': [
    ['The idea of protecting fragile items might seem intuitive, but its impact on your move is substantial.', 'fragile', 'shop/alert-labels.html'],
  ],
  // CP-023 loan approval borrower gift post (Nov 2026): its own in-body links, plus one link to it from the realtor gift guide.
  // L510 (Dec 24, 2026): link existing "moving labels" words to the moving label systems page
  'blog/loan-approval-borrower-gift.html': [
    ["By the TAG-A-ROOM team. Color-coded moving labels, designed by real movers and made in the USA.", "Color-coded moving labels", "shop/moving-label-systems.html"],

    ['You can find all of them on our mortgage companies shop page.', 'mortgage companies shop page', 'shop/mortgage-companies.html'],
    ["If you're closing a lot of loans, you're not ordering one kit at a time. Bulk pricing is available, and you can contact us for custom or bulk orders.", 'contact us', 'contact.html'],
    ['Our realtor moving gift guide covers that side.', 'realtor moving gift guide', 'blog/realtor-closing-gift-guide-practical-moving-solutions.html'],
    ['Yes. Bulk pricing is available, and you can contact us for custom or bulk orders.', 'contact us', 'contact.html'],
    ['See the full lineup on our mortgage companies page', 'mortgage companies page', 'for/mortgage-companies.html'],
    ['or go straight to shop mortgage packs.', 'shop mortgage packs', 'shop/mortgage-companies.html'],
    ['You can also browse all of our marketing gifts for loan officers, realtors and moving companies.', 'marketing gifts', 'shop/marketing-gifts.html'],
  ],
  'blog/moving-in-winter-tips-color-coded-packing-plan.html': [
    // CP-104 (Dec 8, 2026): link to the professional movers winter blog
    ["When every box says where it goes at a glance, the crew moves faster and nobody stands around holding a box in the cold.", "the crew moves faster", "blog/professional-movers-color-coded-labels-winter-moves.html"],
    ["Kitchen, primary bedroom, kids' rooms, bathroom, living room, garage.", "kids' rooms", "moving-with-kids-over-winter-break.html"],
    ["Color tells the crew where a box goes. A content label tells you what's in it when you're unpacking. Our box content labels cover everyday categories like dishes, linens, books, toys and electronics, and the Packing Content Labels 190 Total Labels pack gives you a mix in one set.", "box content labels", "shop/box-content-labels.html"],
    ["Fragile, heavy, open first, don't load. Our alert labels let you mark these so they get the right handling in a busy, slippery move.", "alert labels", "shop/alert-labels.html"],
    ["If you want everything in one place, the Tag-A-Room Move By Color Labeling System 350 Count and the Smooth Move 500 Color Coded Moving Labels sets are built for a full-house move. You can browse all of them on our moving label systems page.", "moving label systems", "shop/moving-label-systems.html"],
    ["The Open First / Don't Load Labels 125 Count make it obvious which boxes ride in your car instead of the truck. For more on packing a first-night box, see our tip on the moving essentials box.", "moving essentials box", "blog/moving-tip-essentials-box.html"],
    ["Use sturdy boxes and tape the bottoms well. Our guide on how to properly pack a cardboard box walks through it.", "properly pack a cardboard box", "blog/properly-pack-a-cardboard-box-for-moving-storage.html"],
    ["Yes. We have sets for every size move, including Apartment Moving Labels 60 Count. See what's built for do-it-yourself families.", "do-it-yourself families", "for/diy-families.html"],
    ["Get organized before the weather turns. Shop moving label systems.", "Shop moving label systems", "shop/moving-label-systems.html"],
    ["Need a custom or bulk order? Contact us.", "Contact us", "contact.html"],
  ],
  'blog/year-end-office-moves-labeling-desks-it-files.html': [
    ["TAG-A-ROOM office labels are built for that job. They keep an office move organized from desk to floor, so IT, files, and furniture land in the right rooms instead of in a pile by the elevator.", "office labels", "shop/office-labels.html"],
    // CP-312 (Dec 22, 2026): paragraph 3 replaced by the refresh
    ["This guide covers the labels for a workplace move: desks, IT, files, and the boxes that have to be opened first. For mixed cartons that don't belong to one desk, our box content labels do the job.", "box content labels", "shop/box-content-labels.html"],
    ["If a piece cannot be stacked, cannot go on the truck yet, or has to be handled a certain way, that is what alert labels are for. \"Open first,\" \"do not load,\" \"fragile,\" and \"caution\" flag what matters at a glance, so a mover does not have to guess.", "alert labels", "shop/alert-labels.html"],
    ["On the office label, write:", "office label", "shop/office-labels.html"],
    ["Start with office labels for desks, IT,", "office labels", "shop/office-labels.html"],
    [" and files. Add alert labels for boxes that should be opened first, not loaded yet, or handled as fragile.", "alert labels", "shop/alert-labels.html"],
    ["Yes. Contact us for custom or bulk orders and we'll help you work out what a move your size needs.", "Contact us", "contact.html"],
    // CP-312 (Dec 22, 2026): links in the new "Give the moving crew one plan to follow" section
    ["Our color coding labels let a mover sort a hallway full of boxes at a glance before anyone reads the fine print.", "color coding labels", "shop/color-coding-labels.html"],
    ["Our label systems for professional movers are built around one room, one color,", "label systems for professional movers", "shop/professional-movers.html"],
    ["and move managers and organizers use them to keep", "move managers and organizers", "for/move-managers.html"],
    ["If you're planning a year-end office move, shop office labels and", "shop office labels", "shop/office-labels.html"],
    [" add alert labels for the boxes that have to stand out. Label the desks, the IT, and the files before the tape goes on, and Monday morning gets a lot quieter.", "alert labels", "shop/alert-labels.html"],
  ],
  // L510 (Dec 24, 2026): link existing "moving labels" words to the moving label systems page
  'blog/realtor-closing-gift-guide-practical-moving-solutions.html': [
    // IL-1207-TAR: packing labels -> /shop/moving-packing-labels
    ["Choose practical moving solutions like color-coded packing labels", "packing labels", "shop/moving-packing-labels.html"],
    ["Tag-A-Room moving labels stand out as an exceptional solution", "Tag-A-Room moving labels", "shop/moving-label-systems.html"],

    ['Present the gift once they get a loan approval or when an offer is accepted by the seller.', 'loan approval', 'blog/loan-approval-borrower-gift.html'],
  ],
  'blog/properly-pack-a-cardboard-box-for-moving-storage.html': [
    ["Add FRAGILE labels on boxes with delicate items to ensure they're handled with care.", 'FRAGILE labels', 'shop/alert-labels.html'],
  ],
  // L510 (Dec 24, 2026): link existing "moving labels" words to the moving label systems page
  'blog/use-tag-a-room-labels-to-organize-your-move.html': [
    ["We always recommend Tag A Room Moving Labels to organize your move.", "Tag A Room Moving Labels", "shop/moving-label-systems.html"],
  ],
  // L510 (Dec 24, 2026): link existing "moving labels" words to the moving label systems page
  'shop/color-coding-labels.html': [
    ["Color coding labels are part of the TAG-A-ROOM line of moving labels", "moving labels", "shop/moving-label-systems.html"],
  ],  // IL-1207-TAR (Dec 24, 2026): link existing words to the packing labels and storage unit labels pages
  'numbered-box-inventory-labels-long-distance-moves.html': [
    ["No. A storage unit stays put, and the goal is finding things later.", "storage unit", "storage-unit-labels.html"],
  ],
};

export function applyInBodyLinks(out, body) {
  for (const [sentence, anchor, href] of IN_BODY_LINKS[out] || []) {
    const s = esc(sentence), a = esc(anchor);
    const n = body.split(s).length - 1;
    if (n !== 1) throw new Error(`In-body link: sentence found ${n} times in ${out}: ${sentence.slice(0, 80)}`);
    const i = s.indexOf(a);
    if (i < 0) throw new Error(`In-body link: anchor "${anchor}" not in sentence (${out})`);
    body = body.replace(s, s.slice(0, i) + `<a href="${href}">${a}</a>` + s.slice(i + a.length));
  }
  return body;
}
