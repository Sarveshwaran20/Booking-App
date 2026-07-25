const GOOGLE_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbxCfnnbZ3I5FylpATzeUJ_JkAmPoA4cFnAYQJCcnZFL-n1BhJDXKOR4yov8F8_aJL18HA/exec";

const plotDatabase = [
  {
    id: 1,
    sqft: "3580.70",
    cents: "8.22",
    dimensions: "North: 69', South: 67'+5', East: 14'+38', West: 50'",
  },
  {
    id: 2,
    sqft: "1477.50",
    cents: "3.39",
    dimensions:
      "15.25m x 10.13m (North: 30', South: 30', East: 50', West: 48'-6')",
  },
  {
    id: 3,
    sqft: "1436.25",
    cents: "3.29",
    dimensions: "North: 30', South: 30', East: 48'-6', West: 47'-3'",
  },
  {
    id: 4,
    sqft: "1395.00",
    cents: "3.20",
    dimensions: "North: 30', South: 30', East: 47'-3', West: 45'-9'",
  },
  {
    id: 5,
    sqft: "1350.00",
    cents: "3.09",
    dimensions: "North: 30', South: 30', East: 45'-9', West: 44'-3'",
  },
  {
    id: 6,
    sqft: "1305.00",
    cents: "2.99",
    dimensions: "North: 30', South: 30', East: 44'-3', West: 42'-9'",
  },
  {
    id: 7,
    sqft: "1260.00",
    cents: "2.89",
    dimensions:
      "12.45m x 13.00m (North: 30', South: 30', East: 42'-9', West: 41'-3')",
  },
  {
    id: 8,
    sqft: "1215.00",
    cents: "2.79",
    dimensions: "North: 30', South: 30', East: 41'-3', West: 39'-9'",
  },
  {
    id: 9,
    sqft: "2295.00",
    cents: "5.27",
    dimensions: "North: 60', South: 60', East: 39'-9', West: 36'-9'",
  },
  {
    id: 10,
    sqft: "2122.50",
    cents: "4.87",
    dimensions:
      "10.35m x 18.30m (North: 60', South: 60', East: 36'-9', West: 34')",
  },
  {
    id: 11,
    sqft: "1637.50",
    cents: "3.76",
    dimensions:
      "11.25m x 18.30m (North: 50', South: 50', East: 34', West: 31'-6')",
  },
  {
    id: 12,
    sqft: "1378.26",
    cents: "3.16",
    dimensions: "North: 45'-6', South: 45'-3', East: 31'-6', West: 29'-3'",
  },
  {
    id: 13,
    sqft: "2328.00",
    cents: "5.34",
    dimensions:
      "9.15m x 19.50m (North: 32'-6', South: 40'-3', East: 64', West: 64'-6')",
  },
  {
    id: 14,
    sqft: "1920.00",
    cents: "4.40",
    dimensions: "9.15m x 19.50m (North: 30', South: 30', East: 64', West: 64')",
  },
  {
    id: 15,
    sqft: "1920.00",
    cents: "4.40",
    dimensions: "9.15m x 19.50m (North: 30', South: 30', East: 64', West: 64')",
  },
  {
    id: 16,
    sqft: "1920.00",
    cents: "4.40",
    dimensions: "9.15m x 19.50m (North: 30', South: 30', East: 64', West: 64')",
  },
  {
    id: 17,
    sqft: "1920.00",
    cents: "4.40",
    dimensions: "9.15m x 19.50m (North: 30', South: 30', East: 64', West: 64')",
  },
  {
    id: 18,
    sqft: "1920.00",
    cents: "4.40",
    dimensions: "9.15m x 19.50m (North: 30', South: 30', East: 64', West: 64')",
  },
  {
    id: 19,
    sqft: "1920.00",
    cents: "4.40",
    dimensions: "9.15m x 19.50m (North: 30', South: 30', East: 64', West: 64')",
  },
  {
    id: 20,
    sqft: "1920.00",
    cents: "4.40",
    dimensions: "9.15m x 19.50m (North: 30', South: 30', East: 64', West: 64')",
  },
  {
    id: 21,
    sqft: "1920.00",
    cents: "4.40",
    dimensions: "9.15m x 19.50m (North: 30', South: 30', East: 64', West: 64')",
  },
  {
    id: 22,
    sqft: "1920.00",
    cents: "4.40",
    dimensions: "9.15m x 19.50m (North: 30', South: 30', East: 64', West: 64')",
  },
  {
    id: 23,
    sqft: "1920.00",
    cents: "4.40",
    dimensions: "9.15m x 19.50m (North: 30', South: 30', East: 64', West: 64')",
  },
  {
    id: 24,
    sqft: "1920.00",
    cents: "4.40",
    dimensions: "9.15m x 19.50m (North: 30', South: 30', East: 64', West: 64')",
  },
  {
    id: 25,
    sqft: "1920.00",
    cents: "4.40",
    dimensions: "9.15m x 19.50m (North: 30', South: 30', East: 64', West: 64')",
  },
  {
    id: 26,
    sqft: "1920.00",
    cents: "4.40",
    dimensions: "9.15m x 19.50m (North: 30', South: 30', East: 64', West: 64')",
  },
  {
    id: 27,
    sqft: "2016.00",
    cents: "4.62",
    dimensions: "9.15m x 19.50m (North: 33', South: 30', East: 64', West: 64')",
  },
];

let liveBookingData = [];
let currentSelectedPlot = null;
let isSubmitting = false;

function formatDate(rawDate) {
  if (!rawDate) return "Not Set";
  let dateStr = String(rawDate);
  if (dateStr.includes("T")) {
    return dateStr.split("T")[0];
  }
  return dateStr;
}

async function fetchPlotData() {
  if (isSubmitting) return;

  try {
    const response = await fetch(GOOGLE_WEB_APP_URL);
    liveBookingData = await response.json();
    updateMapUI();
    const statusText = document.getElementById("statusText");
    if (statusText) {
      statusText.innerText = "System Online ✅";
      statusText.style.color = "#10b981";
    }
  } catch (error) {
    console.error("Error fetching data", error);
    const statusText = document.getElementById("statusText");
    if (statusText) {
      statusText.innerText = "Network error. Retrying...";
      statusText.style.color = "#ef4444";
    }
  }
}

function updateMapUI() {
  plotDatabase.forEach((plot) => {
    const shape = document.getElementById(`plot-${plot.id}`);
    if (!shape) return;

    const bookingInfo = liveBookingData.find(
      (b) => parseInt(b.plotNumber) === plot.id,
    );

    if (bookingInfo && bookingInfo.status === "booked") {
      shape.classList.add("booked");
      shape.onclick = () => openPlotDetails(plot.id, bookingInfo);
    } else {
      shape.classList.remove("booked");
      shape.onclick = () => openPlotDetails(plot.id, null);
    }
  });
}

function openPlotDetails(plotId, bookingInfo) {
  currentSelectedPlot = plotDatabase.find((p) => p.id === plotId);

  document.getElementById("detailTitle").innerText = `Plot No. ${plotId}`;
  document.getElementById("detailSize").innerText =
    currentSelectedPlot.dimensions;
  document.getElementById("detailArea").innerText =
    `${currentSelectedPlot.sqft} Sq.Ft / ${currentSelectedPlot.cents} Cents`;

  const buyerDetailsDiv = document.getElementById("buyerDetails");
  const bookBtn = document.getElementById("openBookingBtn");
  const unbookBtn = document.getElementById("unbookBtn");
  const statusSpan = document.getElementById("detailStatus");

  if (bookingInfo) {
    statusSpan.innerText = "🔴 Sold / Booked";
    statusSpan.style.color = "#ef4444";
    statusSpan.style.fontWeight = "bold";
    buyerDetailsDiv.style.display = "block";

    document.getElementById("detailBuyer").innerText =
      bookingInfo.buyerName || "N/A";
    document.getElementById("detailPhone").innerText =
      bookingInfo.phone || "N/A";
    document.getElementById("detailTotalAmount").innerText =
      bookingInfo.totalAmount || "N/A";
    document.getElementById("detailFundingType").innerText =
      bookingInfo.fundingType || "N/A";
    document.getElementById("detailAdvance").innerText =
      bookingInfo.advancePaid || "N/A";
    document.getElementById("detailAdvanceMode").innerText =
      bookingInfo.advanceMode || "N/A";

    document.getElementById("detailScheduleDays").innerText =
      bookingInfo.scheduleDays || "30 Days";
    document.getElementById("detailScheduleAmount").innerText =
      bookingInfo.scheduleAmount || "0";

    document.getElementById("detailAgreementDate").innerText = formatDate(
      bookingInfo.agreementDate,
    );
    document.getElementById("detailAgreementMode").innerText =
      bookingInfo.agreementMode || "N/A";

    bookBtn.style.display = "none";
    unbookBtn.style.display = "block";
    unbookBtn.onclick = () => unbookPlot(plotId);
  } else {
    statusSpan.innerText = "🟢 Available";
    statusSpan.style.color = "#10b981";
    statusSpan.style.fontWeight = "bold";
    buyerDetailsDiv.style.display = "none";

    bookBtn.style.display = "block";
    bookBtn.onclick = () => openBookingForm();
    unbookBtn.style.display = "none";
  }

  document.getElementById("detailsModal").style.display = "flex";
}

function openBookingForm() {
  document.getElementById("detailsModal").style.display = "none";
  document.getElementById("bookingPlotNum").innerText = currentSelectedPlot.id;
  document.getElementById("bookingModal").style.display = "flex";
}

function backToDetails() {
  document.getElementById("bookingModal").style.display = "none";
  document.getElementById("detailsModal").style.display = "flex";
}

function closeModals() {
  document.getElementById("detailsModal").style.display = "none";
  document.getElementById("bookingModal").style.display = "none";

  document.getElementById("buyerName").value = "";
  document.getElementById("buyerPhone").value = "";
  document.getElementById("totalAmount").value = "";
  document.getElementById("advanceAmount").value = "";
  document.getElementById("scheduleAmount").value = "";
  document.getElementById("agreementDate").value = "";
}

async function submitBooking() {
  const name = document.getElementById("buyerName").value.trim();
  const phone = document.getElementById("buyerPhone").value.trim();
  const total = document.getElementById("totalAmount").value.trim();
  const advance = document.getElementById("advanceAmount").value.trim();

  if (!name || !phone || !total || !advance) {
    alert("Please fill in Name, Phone, Total Amount, and Advance Amount.");
    return;
  }

  if (phone.length !== 10) {
    alert("Please enter a valid 10-digit mobile number.");
    return;
  }

  isSubmitting = true;
  document.getElementById("confirmBtn").innerText = "Processing...";

  const payload = {
    action: "book",
    plotNumber: currentSelectedPlot.id,
    buyerName: name,
    phone: phone,
    totalAmount: total,
    fundingType: document.getElementById("fundingType").value,
    advancePaid: advance,
    advanceMode: document.getElementById("advanceMode").value,
    scheduleDays: document.getElementById("scheduleDays").value,
    scheduleAmount:
      document.getElementById("scheduleAmount").value.trim() || "0",
    agreementDate: document.getElementById("agreementDate").value || "N/A",
    agreementMode: document.getElementById("agreementMode").value,
  };

  try {
    await fetch(GOOGLE_WEB_APP_URL, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    alert(`Success! Plot ${currentSelectedPlot.id} booked for ${name}.`);
    closeModals();
    fetchPlotData();
  } catch (error) {
    alert("Error booking plot. Check internet connection.");
  } finally {
    isSubmitting = false;
    document.getElementById("confirmBtn").innerText = "Confirm Booking";
  }
}

async function unbookPlot(plotId) {
  if (
    !confirm(
      `Are you sure you want to cancel the booking for Plot ${plotId}? This will remove it from the database.`,
    )
  ) {
    return;
  }

  const unbookBtn = document.getElementById("unbookBtn");
  unbookBtn.innerText = "Canceling...";

  const payload = {
    action: "unbook",
    plotNumber: plotId,
  };

  try {
    await fetch(GOOGLE_WEB_APP_URL, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    alert(`Plot ${plotId} is now available again.`);
    closeModals();
    fetchPlotData();
  } catch (error) {
    alert("Error unbooking plot. Check internet connection.");
  } finally {
    unbookBtn.innerText = "Cancel / Unbook Plot";
  }
}

fetchPlotData();
setInterval(fetchPlotData, 5000);
