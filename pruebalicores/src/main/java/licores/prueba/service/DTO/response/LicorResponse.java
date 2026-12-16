package licores.prueba.service.DTO.response;

import java.math.BigDecimal;

public record LicorResponse(Long id, String nombre, String categoria, BigDecimal precio, int stock) {
}
