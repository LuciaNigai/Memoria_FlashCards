package com.lucia.memoria.repository;

import com.lucia.memoria.model.User;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

  Optional<User> findByPublicId(UUID publicId);
}
