package com.agentmesh.agent_mesh.Service;

import com.agentmesh.agent_mesh.Model.Memory;
import com.agentmesh.agent_mesh.Model.User;
import com.agentmesh.agent_mesh.Repo.MemoryRepo;
import com.agentmesh.agent_mesh.Repo.UserRepo;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class MemoryService {

    private final MemoryRepo memoryRepo;
    private final UserRepo userRepo;

    public MemoryService(
            MemoryRepo memoryRepo,
            UserRepo userRepo) {

        this.memoryRepo = memoryRepo;
        this.userRepo = userRepo;
    }

    private User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext()
                        .getAuthentication();

        if (authentication == null ||
                !authentication.isAuthenticated() ||
                authentication instanceof AnonymousAuthenticationToken) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Authentication required");
        }

        String email = authentication.getName();

        return userRepo.findByEmail(email)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.UNAUTHORIZED,
                                "User not found"));
    }

    @Transactional
    public Memory addMemory(String agentId, String content) {

        User user = getCurrentUser();

        if (content == null || content.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Memory content cannot be empty");
        }

        Memory memory = new Memory(agentId, content);

        memory.setOwner(user);

        return memoryRepo.save(memory);
    }

    @Transactional(readOnly = true)
    public List<Memory> getMemories(String agentId) {

        User user = getCurrentUser();

        return memoryRepo.findByAgentIdAndOwner_Id(
                agentId,
                user.getId());
    }
}
