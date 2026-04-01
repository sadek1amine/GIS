import React from "react";
import { View, StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

export default function Index() {
  const htmlContent = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css"/>
    <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>

    <style>
      body { margin:0; }
      #map { height: 100vh; }

      #navbar {
        position: absolute;
        top: 0;
        width: 100%;
        background: black;
        color: white;
        padding: 10px;
        z-index: 1000;
      }

      #searchBox {
        margin-top: 5px;
      }

      #legend {
        position: absolute;
        bottom: 20px;
        left: 10px;
        background: white;
        padding: 10px;
        z-index: 1000;
      }

      #north {
        position: absolute;
        top: 80px;
        right: 10px;
        z-index: 1000;
      }
    </style>
  </head>

  <body>

    <div id="navbar">
      Mini GIS App 🌍
      <br/>
      <input id="searchBox" placeholder="Search place..." />
      <button onclick="search()">Search</button>
    </div>

    <div id="map"></div>

    <div id="legend">
      <b>Legend</b><br/>
      🟦 Water<br/>
      🟩 Land
    </div>

    <img id="north" src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/North_arrow.svg/120px-North_arrow.svg.png" width="50"/>

    <script>
      var map = L.map('map').setView([35.7, -0.63], 10);

      // OSM Base Map
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

      // Scale
      L.control.scale().addTo(map);

      // GeoServer Layer (CHANGE THIS)
      var layer = L.tileLayer.wms("http://192.168.1.24:8081/geoserver/wms", {
        layers: "workspace:layer",
        format: "image/png",
        transparent: true
      }).addTo(map);

      // Layer Control
      L.control.layers(null, { "Geo Layer": layer }).addTo(map);

      // Search (OSM API)
      function search() {
        var query = document.getElementById("searchBox").value;

        fetch("https://nominatim.openstreetmap.org/search?format=json&q=" + query)
          .then(res => res.json())
          .then(data => {
            var lat = data[0].lat;
            var lon = data[0].lon;
            map.setView([lat, lon], 13);
          });
      }

      // Click → Attribute Info (GetFeatureInfo)
      map.on('click', function(e) {
        var url = "http://192.168.1.24:8081/geoserver/wms?" +
          "SERVICE=WMS&VERSION=1.1.1&REQUEST=GetFeatureInfo" +
          "&LAYERS=workspace:layer" +
          "&QUERY_LAYERS=workspace:layer" +
          "&INFO_FORMAT=application/json" +
          "&X=50&Y=50";

        fetch(url)
          .then(res => res.json())
          .then(data => {
            alert(JSON.stringify(data));
          });
      });

    </script>

  </body>
  </html>
  `;

  return (
    <View style={styles.container}>
      <WebView originWhitelist={['*']} source={{ html: htmlContent }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});