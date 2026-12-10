const userFilter = document
  .getElementById("user-filter")
  .addEventListener("submit", (event) => {
    event.preventDefault();
    const query = buildQuery();
    window.location.href = "/tutorials" + query;
  });

function buildQuery() {
  const description = document.getElementById("description").value.trim();
  const sortField = document.getElementById("sort").value;
  const sortDirection = document.getElementById("acendingDecending").value;
  const pageNumber = document.getElementById("pageNumber").value.trim();
  const pageSize = document.getElementById("pageSize").value.trim();

  let queryString = "";
  let firstFilterAdded = false;

  if (pageNumber !== "") {
    queryString =
      updateString(queryString, firstFilterAdded) +
      `page=${encodeURIComponent(pageNumber)}`;
    firstFilterAdded = true;
  }

  if (pageSize !== "") {
    queryString =
      updateString(queryString, firstFilterAdded) +
      `size=${encodeURIComponent(pageSize)}`;
    firstFilterAdded = true;
  }

  if (description !== "") {
    queryString =
      updateString(queryString, firstFilterAdded) +
      `description=${encodeURIComponent(description)}`;
    firstFilterAdded = true;
  }

  if (sortField !== "invalid" && sortField !== "") {
    queryString =
      updateString(queryString, firstFilterAdded) +
      `sort=${encodeURIComponent(sortField)}:${encodeURIComponent(sortDirection)}`;
    firstFilterAdded = true;
  }

  return queryString;
}

function updateString(queryString, firstAdded) {
  if (firstAdded) {
    queryString += "&";
  } else {
    queryString += "?";
  }
  return queryString;
}
