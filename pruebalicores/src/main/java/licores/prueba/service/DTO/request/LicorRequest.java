package licores.prueba.service.DTO.request;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class LicorRequest {
	private String nombre;
	private String categoria;
	private BigDecimal precio;
	private int stock;
}
