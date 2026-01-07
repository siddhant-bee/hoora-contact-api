export function normalizeRevenue(apiResponse) {
  const record = apiResponse?.data?.[0];

  if (!record) {
    return null;
  }

  const spTotalPayment = (record.spShare || 0) + (record.spTravel || 0);
  const pmTotalPayment = (record.pmShare || 0) + (record.pmTravel || 0);

  return {
    city: record.city,
    franchiseName: record.franchiseName,
    partnerName: record.partnerName,

    spTotalPayment,
    pmTotalPayment,

    spBreakdown: {
      share: record.spShare,
      travel: record.spTravel
    },
    pmBreakdown: {
      share: record.pmShare,
      travel: record.pmTravel
    },

    totalAmount: record.totalAmount,
    totalNetRevenue: record.totalNetRevenue
  };
}
