package com.agentmesh.agent_mesh;

import com.agentmesh.agent_mesh.Model.User;
import com.agentmesh.agent_mesh.Repo.UserRepo;
import com.agentmesh.agent_mesh.Service.userWorkspace;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;

import java.nio.file.Path;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;


class userWorkspaceTest {

    @TempDir
    Path tempDir;

    private userWorkspace workspaceService;
    private UserRepo userRepo;

    @BeforeEach
    void setup() {

        userRepo = mock(UserRepo.class);

        User user = mock(User.class);

        when(user.getId()).thenReturn(7L);

        when(userRepo.findByEmail("test@example.com"))
                .thenReturn(Optional.of(user));

        var authentication =
                new UsernamePasswordAuthenticationToken(
                        "test@example.com",
                        null,
                        List.of()
                );

        SecurityContextHolder.getContext()
                .setAuthentication(authentication);

        workspaceService = new userWorkspace(
                userRepo,
                tempDir.toString()
        );
    }

    @AfterEach
    void cleanup() {
        SecurityContextHolder.clearContext();
    }

    @Test
    void validPathAllowed() throws Exception {

        Path path = workspaceService.resolvePath("test.txt");

        assertEquals(
                workspaceService.getUserWorkspace()
                        .resolve("test.txt"),
                path
        );
    }

    @Test
    void parentTraversalBlocked() {

        assertThrows(
                SecurityException.class,
                () -> workspaceService.resolvePath("../test.txt")
        );
    }

    @Test
    void nestedTraversalBlocked() {

        assertThrows(
                SecurityException.class,
                () -> workspaceService.resolvePath(
                        "folder/../../test.txt"
                )
        );
    }

    @Test
    void absolutePathBlocked() {

        assertThrows(
                SecurityException.class,
                () -> workspaceService.resolvePath(
                        tempDir.resolve("outside.txt").toString()
                )
        );
    }

    @Test
    void crossAccountAccessBlocked() {

        assertThrows(
                SecurityException.class,
                () -> workspaceService.resolvePath(
                        "../user-8/private.txt"
                )
        );
    }

    @Test
    void workspaceRootModificationBlocked() {

        assertThrows(
                SecurityException.class,
                () -> workspaceService.resolvePath(".")
        );
    }

    @Test
    void emptyPathBlocked() {

        assertThrows(
                SecurityException.class,
                () -> workspaceService.resolvePath("")
        );
    }

    @Test
    void unauthenticatedAccessBlocked() {

        SecurityContextHolder.clearContext();

        assertThrows(
                org.springframework.web.server.ResponseStatusException.class,
                () -> workspaceService.resolvePath("test.txt")
        );
    }
}
