# Parks Winnipeg API

A web application that allows users to search for parks in Winnipeg using the City of Winnipeg Open Data catalogue API.

## Description

This project is an interactive web application that enables users to search for parks by name in Winnipeg, Manitoba. The application fetches real-time data from the City of Winnipeg's Open Data API and displays detailed information about matching parks.

## Features

- **Search Functionality**: Search for parks by name with partial matching
- **Real-time Data**: Fetches current data from the City of Winnipeg Open Data API
- **Detailed Information**: Displays comprehensive park details including:
  - Park name
  - Neighbourhood
  - Location description
  - Park category
  - District
- **Responsive Design**: Clean and user-friendly interface
- **Error Handling**: Graceful error messages for failed requests or no results

## Technologies Used

- **HTML5**: Structure and content
- **CSS3**: Styling and layout
- **JavaScript (ES6+)**: API integration and DOM manipulation
- **Fetch API**: Asynchronous data retrieval
- **City of Winnipeg Open Data API**: Data source

## How to Use

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Enter a park name (or partial name) in the search box
4. Click the "Search" button
5. View the results displayed below the search form


## 🔗 API Information

**API Endpoint**: `https://data.winnipeg.ca/resource/tx3d-pfxq.json`

**Query Parameters**:
- Search by park name (case-insensitive, partial matching)
- Results ordered alphabetically by park name
- Limited to 100 results per query



## Data Source

Data provided by the [City of Winnipeg Open Data catalogue](https://data.winnipeg.ca/)

## Features in Detail

### Search Algorithm
- Case-insensitive search
- Partial name matching (e.g., searching "Central" will find "Central Park", "Winnipeg Central Park", etc.)
- Alphabetically sorted results

### User Interface
- Clean, centered layout
- Visual feedback on hover for buttons
- Styled result cards for easy reading
- Header image for visual appeal



## License

This project uses public data from the City of Winnipeg Open Data catalogue.

---

**Last Updated**: February 2026
