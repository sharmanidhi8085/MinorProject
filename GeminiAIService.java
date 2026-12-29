package caresync.backend.service;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;

@Service
public class GeminiAIService {

    @Value("${gemini.api.key}")
    private String apiKey;

    public Map<String, String> generateMultilingualHealthPlan(String language, String query, MultipartFile file) throws Exception {
        String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=" + apiKey;

        String prompt = "You are CareSync AI medical assistant. Analyze the uploaded medical report/prescription or user query: '"
                + (query != null ? query : "") + "'. "
                + "Respond STRICTLY in " + language + " language. "
                + "Return ONLY a valid JSON object with three keys: "
                + "\"explanation\" (simple explanation of report/condition), "
                + "\"medicines\" (clear dosage and timing schedule), and "
                + "\"dietPlan\" (foods to eat and avoid).";

        List<Map<String, Object>> parts = new ArrayList<>();
        parts.add(Map.of("text", prompt));

        if (file != null && !file.isEmpty()) {
            String base64Data = Base64.getEncoder().encodeToString(file.getBytes());
            parts.add(Map.of(
                "inline_data", Map.of(
                    "mime_type", file.getContentType(),
                    "data", base64Data
                )
            ));
        }

        Map<String, Object> requestBody = Map.of(
            "contents", List.of(Map.of("parts", parts)),
            "generationConfig", Map.of("response_mime_type", "application/json")
        );

        String responseBody = RestClient.create()
        .post()
        .uri(url)
        .contentType(MediaType.APPLICATION_JSON)
        .body(requestBody)
        .retrieve()
        .body(String.class);

       ObjectMapper mapper = new ObjectMapper();
       JsonNode root = mapper.readTree(responseBody);
       String jsonText = root.path("candidates").path(0).path("content")
          .path("parts").path(0).path("text").asString();
       JsonNode plan = mapper.readTree(jsonText);

    return Map.of(
        "explanation", toText(plan.path("explanation")),
        "medicines", toText(plan.path("medicines")),
        "dietPlan", toText(plan.path("dietPlan"))
);
    }
    private String toText(JsonNode node) {
    if (node.isMissingNode() || node.isNull()) return "";
    List<String> lines = new ArrayList<>();
    if (node.isArray()) {
        for (JsonNode item : node) lines.add(toText(item));
    } else if (node.isObject()) {
        for (Map.Entry<String, JsonNode> e : node.properties())
            lines.add(e.getKey() + ": " + toText(e.getValue()));
    } else {
        return node.asString();
    }
    return String.join("\n", lines);
}
}
