// In-body internal links, applied to the rendered page body (copy unchanged).
// Each entry: [exact existing sentence, anchor text inside it, target page].
// The build fails if a sentence is missing or appears more than once, so a
// copy change in the design can't silently drop or misplace a link.
// Targets use the design's page paths; relocate()/cleanLinks() turn them
// into the site's clean relative URLs.
import { esc } from './lib/dc.mjs';

export const IN_BODY_LINKS = {
  // CP-204 (Dec 7, 2026): links to the moving-with-kids page
  'blog/moving-tip-essentials-box.html': [
    ["everything you need for your first night and morning in your new space.", "first night", "moving-with-kids-over-winter-break.html"],
  ],
  'for/diy-families.html': [
    ["A calmer move for the whole family.", "whole family", "moving-with-kids-over-winter-break.html"],
  ],
  'blog/winter-pack-outs-after-burst-pipes-labeling-contents.html': [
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
    ["If you're labeling boxes that are going into a storage unit for a move or a longer hold, we already have a page on color-coded labels for storage units.", "color-coded labels for storage units", "storage-unit-labels.html"],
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
    ['Label systems for professional movers, straight from our store.', 'Label systems', 'shop/moving-label-systems.html'],
  ],
  'blog/moving-tip-label-strategically.html': [
    ['Now, think about the alternative: not using color-coded labels.', 'color-coded labels', 'shop/moving-label-systems.html'],
  ],
  'blog/complete-interstate-moving-checklist-2026.html': [
    ['Next, implementing the Tag-A-Room color-coding strategy can greatly reduce confusion during the move.', 'color-coding', 'shop/color-coding-labels.html'],
  ],
  'blog/simplify-your-home-downsizing-journey-with-tag-a-room-moving-labels.html': [
    ["Each color coded label corresponds to a specific room or category, so you'll always know exactly where your items belong.", 'color coded label', 'shop/color-coding-labels.html'],
  ],
  'blog/handling-with-care-the-art-of-protecting-fragile-items-during-your-move.html': [
    ['The idea of protecting fragile items might seem intuitive, but its impact on your move is substantial.', 'fragile', 'shop/alert-labels.html'],
  ],
  // CP-023 loan approval borrower gift post (Nov 2026): its own in-body links, plus one link to it from the realtor gift guide.
  'blog/loan-approval-borrower-gift.html': [
    ['You can find all of them on our mortgage companies shop page.', 'mortgage companies shop page', 'shop/mortgage-companies.html'],
    ["If you're closing a lot of loans, you're not ordering one kit at a time. Bulk pricing is available, and you can contact us for custom or bulk orders.", 'contact us', 'contact.html'],
    ['Our realtor moving gift guide covers that side.', 'realtor moving gift guide', 'blog/realtor-closing-gift-guide-practical-moving-solutions.html'],
    ['Yes. Bulk pricing is available, and you can contact us for custom or bulk orders.', 'contact us', 'contact.html'],
    ['See the full lineup on our mortgage companies page', 'mortgage companies page', 'for/mortgage-companies.html'],
    ['or go straight to shop mortgage packs.', 'shop mortgage packs', 'shop/mortgage-companies.html'],
    ['You can also browse all of our marketing gifts for loan officers, realtors and moving companies.', 'marketing gifts', 'shop/marketing-gifts.html'],
  ],
  'blog/moving-in-winter-tips-color-coded-packing-plan.html': [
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
    ["This post is about labeling a workplace move at the end of the year: desks, IT, and files, plus the boxes that have to be opened first. It is not a packing-services sales page, and it is not about holiday decorations at home. If you also need general box content labels for mixed cartons, those are in the box content labels shop.", "box content labels", "shop/box-content-labels.html"],
    ["If a piece cannot be stacked, cannot go on the truck yet, or has to be handled a certain way, that is what alert labels are for. \"Open first,\" \"do not load,\" \"fragile,\" and \"caution\" flag what matters at a glance, so a mover does not have to guess.", "alert labels", "shop/alert-labels.html"],
    ["On the office label, write:", "office label", "shop/office-labels.html"],
    ["Start with office labels for desks, IT,", "office labels", "shop/office-labels.html"],
    [" and files. Add alert labels for boxes that should be opened first, not loaded yet, or handled as fragile.", "alert labels", "shop/alert-labels.html"],
    ["Yes. Contact us for custom or bulk orders. We don't list prices in this post.", "Contact us", "contact.html"],
    ["If you're planning a year-end office move, shop office labels and", "shop office labels", "shop/office-labels.html"],
    [" add alert labels for the boxes that have to stand out. Label the desks, the IT, and the files before the tape goes on, and Monday morning gets a lot quieter.", "alert labels", "shop/alert-labels.html"],
  ],
  'blog/realtor-closing-gift-guide-practical-moving-solutions.html': [
    ['Present the gift once they get a loan approval or when an offer is accepted by the seller.', 'loan approval', 'blog/loan-approval-borrower-gift.html'],
  ],
  'blog/properly-pack-a-cardboard-box-for-moving-storage.html': [
    ["Add FRAGILE labels on boxes with delicate items to ensure they're handled with care.", 'FRAGILE labels', 'shop/alert-labels.html'],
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
