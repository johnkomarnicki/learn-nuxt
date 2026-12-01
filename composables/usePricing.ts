export const usePricing = () => {
  const { pricing } = useAppConfig();

  return computed(() => {
    const { regularPrice, currency, sale } = pricing;
    const onSale = sale.active && sale.price < regularPrice;
    const price = onSale ? sale.price : regularPrice;

    const format = (value: number) =>
      new Intl.NumberFormat("en-US", { style: "currency", currency }).format(
        value
      );

    return {
      onSale,
      saleName: sale.name,
      currency,
      price,
      regularPrice,
      formattedPrice: format(price),
      formattedRegularPrice: format(regularPrice),
      discountPercent: onSale
        ? Math.round((1 - sale.price / regularPrice) * 100)
        : 0,
      checkoutUrl: onSale ? sale.checkoutUrl : pricing.checkoutUrl,
    };
  });
};
