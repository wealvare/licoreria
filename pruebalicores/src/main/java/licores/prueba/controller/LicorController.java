package licores.prueba.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import licores.prueba.service.LicorService;
import licores.prueba.service.DTO.request.LicorRequest;
import licores.prueba.service.DTO.response.LicorResponse;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/licores")
@RequiredArgsConstructor
@Tag(name = "Licores", description = "Gestión del catálogo y stock de licores")
public class LicorController {

	private final LicorService licorService;

	@GetMapping
	@Operation(summary = "Listar licores")
	public List<LicorResponse> listar() {
		return licorService.listar();
	}

	@GetMapping("/{id}")
	@Operation(summary = "Obtener licor por ID")
	public LicorResponse buscarPorId(@PathVariable Long id) {
		return licorService.buscarPorId(id);
	}

	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	@Operation(summary = "Crear un licor")
	public LicorResponse crear(@RequestBody LicorRequest request) {
		return licorService.guardar(request);
	}

	@PutMapping("/{id}")
	@Operation(summary = "Actualizar un licor")
	public LicorResponse actualizar(@PathVariable Long id, @RequestBody LicorRequest request) {
		return licorService.actualizar(id, request);
	}

	@DeleteMapping("/{id}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	@Operation(summary = "Eliminar un licor")
	public void eliminar(@PathVariable Long id) {
		licorService.eliminar(id);
	}
}
