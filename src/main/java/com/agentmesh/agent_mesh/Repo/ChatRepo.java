package com.agentmesh.agent_mesh.Repo;

import com.agentmesh.agent_mesh.Model.ChatMemory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ChatRepo extends JpaRepository<ChatMemory, Long> {

    List<ChatMemory> findByOwner_IdOrderByUpdatedAtDesc(Long ownerId);

    Optional<ChatMemory> findByIdAndOwner_Id(Long id, Long ownerId);
}