
package com.agentmesh.agent_mesh.Service;

import com.agentmesh.agent_mesh.Model.User;
import com.agentmesh.agent_mesh.Repo.UserRepo;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.LinkOption;

@Service
public class userWorkspace {

    private final UserRepo userRepo;
    private final Path workspaceRoot;

    public userWorkspace(
            UserRepo userRepo,
            @Value("${agent.filesystem.workspace}") String workspace) {

        this.userRepo = userRepo;
        this.workspaceRoot = Path.of(workspace)
                .toAbsolutePath()
                .normalize();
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

        return userRepo.findByEmail(authentication.getName())
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.UNAUTHORIZED,
                                "User not found"));
    }

    public Path getUserWorkspace() {

        User user = getCurrentUser();

        Path userDirectory = workspaceRoot
                .resolve("user-" + user.getId())
                .normalize();

        try {
            Files.createDirectories(workspaceRoot);

            if (!workspaceRoot.toRealPath().equals(workspaceRoot)) {
                throw new SecurityException("Invalid workspace root");
            }

            Files.createDirectories(userDirectory);

            if (Files.isSymbolicLink(userDirectory) ||
                    !Files.isDirectory(
                            userDirectory,
                            LinkOption.NOFOLLOW_LINKS) ||
                    !userDirectory.toRealPath().equals(userDirectory)) {

                throw new SecurityException("Invalid user workspace");
            }

            return userDirectory;

        } catch (IOException e) {
            throw new IllegalStateException(
                    "Unable to initialize workspace", e);
        }
    }

    public Path resolvePath(String filePath) throws IOException {

        Path userDirectory = getUserWorkspace();

        if (filePath == null || filePath.isBlank()) {
            throw new SecurityException("Invalid file path");
        }

        Path requestedPath = Path.of(filePath);

        if (requestedPath.isAbsolute() ||
                requestedPath.getRoot() != null) {

            throw new SecurityException(
                    "Absolute paths are not allowed");
        }

        Path resolvedPath = userDirectory
                .resolve(requestedPath)
                .normalize();

        if (!resolvedPath.startsWith(userDirectory) ||
                resolvedPath.equals(userDirectory)) {

            throw new SecurityException(
                    "Access denied: invalid workspace path");
        }

        Path current = userDirectory;

        for (Path part : userDirectory.relativize(resolvedPath)) {

            current = current.resolve(part);

            if (Files.isSymbolicLink(current)) {
                throw new SecurityException(
                        "Symbolic links are not allowed");
            }

            if (Files.exists(current, LinkOption.NOFOLLOW_LINKS)) {

                if (!current.toRealPath().startsWith(userDirectory)) {
                    throw new SecurityException(
                            "Access outside workspace denied");
                }
            }
        }

        return resolvedPath;
    }
}
