const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

async function checkWeather(city) {
    try {
        //Gọi Geocoding API để đổi tên thành phố ra Tọa độ (Lat/Lon)
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        // Kiểm tra xem có tìm thấy thành phố không
        if (!geoData.results || geoData.results.length === 0) {
            alert("City not found! Please try another name.");
            return;
        }

        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;
        const cityName = geoData.results[0].name; // Lấy tên chuẩn xác của thành phố

        //Gọi Weather API bằng Tọa độ vừa lấy được
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        //Cập nhật dữ liệu lên giao diện HTML
        document.querySelector(".city").innerHTML = cityName;
        document.querySelector(".temp").innerHTML = Math.round(weatherData.current.temperature_2m) + "°C";
        document.querySelector(".humidity").innerHTML = weatherData.current.relative_humidity_2m + "%";
        document.querySelector(".wind").innerHTML = weatherData.current.wind_speed_10m + " km/h";

    } catch (error) {
        console.error("Lỗi khi gọi API:", error);
        alert("Something went wrong! Vui lòng kiểm tra lại kết nối mạng.");
    }
}

// Lắng nghe sự kiện click vào nút Search
searchBtn.addEventListener("click", () => {
    if (searchBox.value.trim() !== "") {
        checkWeather(searchBox.value);
    } else {
        alert("Please enter a city name!");
    }
});

searchBox.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        searchBtn.click();
    }
})