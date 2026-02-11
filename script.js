/******w**************
    Description: AJAX Using Open Data
    
*********************/
// this is for DOM content
document.addEventListener("DOMContentLoaded", function () {
    // Event listener for form submission with the submit button
    document.getElementById("searchForm").addEventListener("submit", function (event) {
        event.preventDefault();
        // Get the search term from the form input field 
        const searchTerm = document.getElementById("searchInput").value.trim();
        if (!searchTerm) return;
        // API URL with search term parameter
        const apiUrl = `https://data.winnipeg.ca/resource/tx3d-pfxq.json?` +
            `$where=lower(park_name) LIKE lower('%25${encodeURIComponent(searchTerm)}%25')` +
            `&$order=park_name ASC` +
            `&$limit=100`;
        // Fetch data from the API
        fetch(apiUrl)
            .then(response => {
                if (!response.ok) { // Check if the request was successful
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                return response.json(); 
            })
            .then(data => {
                const resultsDiv = document.getElementById("results");
                resultsDiv.innerHTML = ""; // Clear previous results

                if (!Array.isArray(data) || data.length === 0) { // Check if data is empty
                    resultsDiv.innerHTML = "<p>No parks found</p>";
                    return;
                }
                // Display the results
                data.forEach(park => {
                    const parkDiv = document.createElement("div");
                    parkDiv.className = "park";
                    parkDiv.innerHTML = `
                        ${park.park_name}<br>
                        Neighbourhood: ${park.neighbourhood}<br>
                        Location: ${park.location_description}<br>
                        Park Category: ${park.park_category}<br>
                        District: ${park.district}
                    `;
                    resultsDiv.appendChild(parkDiv); // Append the park div to the results div
                });
            })
            // Errors 
            .catch(error => {
                console.error("Error fetching data:", error);
                document.getElementById("results").innerHTML = "<p>Error Please try again later</p>";
            });
    });
});