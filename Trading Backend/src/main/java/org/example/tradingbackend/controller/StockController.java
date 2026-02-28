package org.example.tradingbackend.controller;

import lombok.RequiredArgsConstructor;
import org.example.tradingbackend.service.StockPriceService;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/stocks")
@RequiredArgsConstructor
@CrossOrigin("*")
public class StockController {

    private final StockPriceService stockPriceService;

    // ================= GET ALL STOCKS =================
    @GetMapping("/stocks")
    public Map<String, BigDecimal> getAllStocks() {

        String[] symbols = {"AAPL", "TSLA", "GOOGL", "INFY", "TCS"};

        Map<String, BigDecimal> result = new HashMap<>();

        for (String symbol : symbols) {
            result.put(symbol, stockPriceService.getPrice(symbol));
        }

        return result;
    }

    // ================= GET SINGLE STOCK =================
    @GetMapping("/{symbol}")
    public Map<String, Object> getPrice(@PathVariable String symbol) {

        BigDecimal price = stockPriceService.getPrice(symbol);

        Map<String, Object> response = new HashMap<>();
        response.put("symbol", symbol.toUpperCase());
        response.put("price", price);

        return response;
    }
}
