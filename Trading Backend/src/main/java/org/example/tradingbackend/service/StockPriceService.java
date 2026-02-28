package org.example.tradingbackend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.util.Map;

@Service
public class StockPriceService {

    @Value("${eodhd.api.key}")
    private String apiKey;

    private final RestTemplate restTemplate = new RestTemplate();

    public BigDecimal getPrice(String symbol) {

        String fullSymbol = formatSymbol(symbol);

        String url = "https://eodhd.com/api/real-time/"
                + fullSymbol
                + "?api_token="
                + apiKey
                + "&fmt=json";

        Map<String, Object> response =
                restTemplate.getForObject(url, Map.class);

        if (response == null || !response.containsKey("close")) {
            throw new RuntimeException("Invalid stock symbol: " + symbol);
        }

        Double price = (Double) response.get("close");

        return BigDecimal.valueOf(price);
    }

    public Map<String, Object> getFullStockData(String symbol) {
        String fullSymbol = formatSymbol(symbol);

        String url = "https://eodhd.com/api/real-time/"
                + fullSymbol
                + "?api_token="
                + apiKey
                + "&fmt=json";

        return restTemplate.getForObject(url, Map.class);
    }

    private String formatSymbol(String symbol) {
        symbol = symbol.toUpperCase();

        // If Indian stock
        if (symbol.equals("INFY") || symbol.equals("TCS")) {
            return symbol + ".NSE";
        }

        // Default US stocks
        return symbol + ".US";
    }
}