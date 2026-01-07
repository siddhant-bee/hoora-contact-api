export function normalizeBookings(apiResponse) {
  const bookings =
    apiResponse?.data?.[0]?.bookings?.[0]?.bookings || [];

  return bookings.map(b => ({
    bookingId: b._id,
    dateTime: b.dateTime,
    bookingStatus: b.bookingStatus,
    paymentStatus: b.paymentStatus,
    paymentMode: b.paymentMode,

    amount: b.service?.amount,
    serviceName: b.service?.serviceName,
    serviceTime: b.totalServiceTime,

    customerName: b.customer?.customerName,
    customerPhone: b.customer?.customerNumber,

    partnerName: b.partnerDetails?.partnerName,
    franchiseName: b.partnerDetails?.franchiseName,
    city: b.partnerDetails?.regionName
  }));
}
