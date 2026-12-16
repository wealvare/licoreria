package licores.prueba.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import licores.prueba.model.Licor;

public interface LicorRepository extends JpaRepository<Licor, Long> {
}
