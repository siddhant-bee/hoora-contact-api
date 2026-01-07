import hooraClient from "../config/hooraClient.js";

export async function fetchRevenueDetails({
  startDate,
  endDate,
  city = "Gandhinagar"
}) {
  const response = await hooraClient.get(
    "/admin/live/franchise/get-revenue-details",
    {
      params: {
        startDateFilter: startDate,
        endDateFilter: endDate,
        paymentMode: "",
        selectedCity: city
      }
    }
  );

  return response.data;
}
