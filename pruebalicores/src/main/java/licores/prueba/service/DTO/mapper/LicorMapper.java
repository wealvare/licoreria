package licores.prueba.service.DTO.mapper;

import org.springframework.stereotype.Component;

import licores.prueba.model.Licor;
import licores.prueba.service.DTO.request.LicorRequest;
import licores.prueba.service.DTO.response.LicorResponse;

@Component
public class LicorMapper {

	public Licor toEntity(LicorRequest request) {
		return new Licor(
				request.getNombre(),
				request.getCategoria(),
				request.getPrecio(),
				request.getStock());
	}

	public void updateEntity(Licor licor, LicorRequest request) {
		licor.setNombre(request.getNombre());
		licor.setCategoria(request.getCategoria());
		licor.setPrecio(request.getPrecio());
		licor.setStock(request.getStock());
	}

	public LicorResponse toResponse(Licor licor) {
		return new LicorResponse(
				licor.getId(),
				licor.getNombre(),
				licor.getCategoria(),
				licor.getPrecio(),
				licor.getStock());
	}
}
