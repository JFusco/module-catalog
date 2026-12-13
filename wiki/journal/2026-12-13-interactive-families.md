---
topics: [module-identities]
plans: [2026-12-13-distinguish-interactive-selection-and-calculation-bc16814aab.md]
issue: 'https://github.com/jfusco/module-catalog/issues/33'
issues: ['https://github.com/jfusco/module-catalog/issues/33']
---

# Selection and calculation need their own checks

[Adobe Commerce](https://experienceleague.adobe.com/en/docs/commerce-admin/stores-sales/shopper-tools/product-compare)
shows how people add and remove comparison items. The catalog asks projects
to verify duplicate behavior and configured limits as well.
[Investor.gov](https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator)
provides an example of inputs that drive an estimate. The catalog requires
input recovery and an updated result without prescribing any formula.

The lookup tests cover both families and protect the distinction between
selection and a comparison table, and between calculation and an embed.
