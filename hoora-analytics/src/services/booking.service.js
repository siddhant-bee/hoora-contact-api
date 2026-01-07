import hooraClient from "../config/hooraClient.js";

export async function fetchBookingHistory({
  city = "Gandhinagar",
  limit = 10,
  skip = 0
}) {
  const response = await hooraClient.get(
    "/admin/live/franchise/get-all-booking-history",
    {
      params: {
        bookingStatus: "",
        paymentMode: "",
        selectedCities: city,
        partnerId: "",
        limit,
        skipCount: skip,
        searchField: "",
        fetchPendingRefunds: ""
      }
    }
  );

  return response.data;
}
