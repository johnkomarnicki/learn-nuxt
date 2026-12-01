// Central place for course pricing and sale settings.
// Update the values here and every price, banner, button and SEO tag on the site follows.
export default defineAppConfig({
  pricing: {
    currency: "USD",
    // Full price of the course.
    regularPrice: 39.99,
    // Regular checkout link (used when no sale is active).
    checkoutUrl:
      "https://john-komarnicki.teachable.com/purchase?product_id=6443243",
    sale: {
      // Set to false to end the sale: the banner disappears and prices/links revert.
      active: true,
      name: "Post Cyber Monday Sale",
      price: 19.99,
      checkoutUrl:
        "https://checkout.teachable.com/secure/1251673/checkout/order_l2833l53?coupon_code=CYBER_MONDAY_50",
    },
  },
});
