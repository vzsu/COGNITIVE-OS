import { loadContent, report } from './content-lib';

const { bundle, issues } = loadContent();
console.log(`content: ${bundle.items.length} items, ${bundle.cards.length} cards, ${bundle.cases.length} cases`);
process.exit(report(issues) > 0 ? 1 : 0);
