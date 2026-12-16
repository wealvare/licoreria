package licores.prueba.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import licores.prueba.model.Licor;
import licores.prueba.repository.LicorRepository;
import licores.prueba.service.DTO.mapper.LicorMapper;
import licores.prueba.service.DTO.request.LicorRequest;
import licores.prueba.service.DTO.response.LicorResponse;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class LicorService {

	private final LicorRepository licorRepository;
	private final LicorMapper licorMapper;

	@Transactional(readOnly = true)
	public List<LicorResponse> listar() {
		return licorRepository.findAll().stream().map(licorMapper::toResponse).toList();
	}

	@Transactional(readOnly = true)
	public LicorResponse buscarPorId(Long id) {
		return licorMapper.toResponse(obtenerLicor(id));
	}

	public LicorResponse guardar(LicorRequest request) {
		validarStock(request);
		return licorMapper.toResponse(licorRepository.save(licorMapper.toEntity(request)));
	}

	public LicorResponse actualizar(Long id, LicorRequest request) {
		validarStock(request);
		Licor licor = obtenerLicor(id);
		licorMapper.updateEntity(licor, request);
		return licorMapper.toResponse(licorRepository.save(licor));
	}

	public void eliminar(Long id) {
		licorRepository.delete(obtenerLicor(id));
	}

	private Licor obtenerLicor(Long id) {
		return licorRepository.findById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Licor no encontrado"));
	}

	private void validarStock(LicorRequest request) {
		if (request.getStock() < 0) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El stock no puede ser negativo");
		}
	}
}
