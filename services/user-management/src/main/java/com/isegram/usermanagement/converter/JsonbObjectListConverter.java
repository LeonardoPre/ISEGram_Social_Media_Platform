package com.isegram.usermanagement.converter;

import java.util.List;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.isegram.usermanagement.dto.ProfileReference;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter(autoApply = true)
public class JsonbObjectListConverter implements AttributeConverter<List<ProfileReference>, String> {

    private static final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public String convertToDatabaseColumn(List<ProfileReference> attribute) {
        try {
            return attribute == null ? null : objectMapper.writeValueAsString(attribute);
        } catch (Exception e) {
            throw new RuntimeException("Error converting list to JSONB", e);
        }
    }

    @Override
    public List<ProfileReference> convertToEntityAttribute(String dbData) {
        try {
            return dbData == null ? null : objectMapper.readValue(dbData, new TypeReference<List<ProfileReference>>() {
            });
        } catch (Exception e) {
            throw new RuntimeException("Error converting JSONB to list", e);
        }
    }
}
