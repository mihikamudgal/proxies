
package com.agentmesh.agent_mesh.Tools;

import com.agentmesh.agent_mesh.Service.userWorkspace;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.LinkOption;
import java.nio.charset.StandardCharsets;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Component
public class FileSystem {

    private final userWorkspace workspaceService;

    private static final long MAX_FILE_SIZE = 1024 * 1024;
    private static final int MAX_RESULTS = 200;
    private static final int MAX_SEARCH_ENTRIES = 2000;

    public FileSystem(userWorkspace workspaceService) {
        this.workspaceService = workspaceService;
    }

    @Tool(description = "List files and folders inside the current workspace")
    public String listFiles() {

        try {
            Path fileRoot = workspaceService.getUserWorkspace();

            try (Stream<Path> paths = Files.walk(fileRoot, 3)) {

                return paths
                        .limit(MAX_SEARCH_ENTRIES)
                        .filter(path -> !path.equals(fileRoot))
                        .filter(path -> !isIgnored(fileRoot, path))
                        .filter(path -> isSafePath(fileRoot, path))
                        .limit(MAX_RESULTS)
                        .map(path -> fileRoot.relativize(path).toString())
                        .collect(Collectors.joining("\n"));
            }

        } catch (IOException | SecurityException e) {
            return "Unable to list workspace files";
        }
    }

    @Tool(description = "Read the contents of a file inside the workspace")
    public String readFile(String filePath) {

        try {
            Path path = workspaceService.resolvePath(filePath);

            if (!Files.isRegularFile(path, LinkOption.NOFOLLOW_LINKS)) {
                return "File not found or invalid file";
            }

            if (Files.size(path) > MAX_FILE_SIZE) {
                return "File exceeds maximum allowed size";
            }

            return Files.readString(path);

        } catch (IOException | SecurityException e) {
            return "Unable to read file: access denied or invalid path";
        }
    }

    @Tool(description = "Search source files in the workspace for text")
    public String searchFiles(String searchItem) {

        if (searchItem == null || searchItem.isBlank()) {
            return "Search text cannot be empty";
        }

        try {
            Path fileRoot = workspaceService.getUserWorkspace();

            try (Stream<Path> paths = Files.walk(fileRoot, 10)) {

                return paths
                        .limit(MAX_SEARCH_ENTRIES)
                        .filter(path -> !isIgnored(fileRoot, path))
                        .filter(path -> Files.isRegularFile(
                                path, LinkOption.NOFOLLOW_LINKS))
                        .filter(path -> isSafePath(fileRoot, path))
                        .filter(path -> containsText(path, searchItem))
                        .limit(MAX_RESULTS)
                        .map(path -> fileRoot.relativize(path).toString())
                        .collect(Collectors.joining("\n"));
            }

        } catch (IOException | SecurityException e) {
            return "Unable to search workspace";
        }
    }

    @Tool(description = "Create a directory inside the workspace")
    public String createDirectory(String directoryPath) {

        try {
            Path path = workspaceService.resolvePath(directoryPath);

            Files.createDirectories(path);

            return "Directory created: " + directoryPath;

        } catch (IOException | SecurityException e) {
            return "Unable to create directory";
        }
    }

    @Tool(description = "Create or replace a file inside the workspace")
    public String writeFile(String filePath, String content) {

        try {
            if (content == null) {
                return "Content cannot be null";
            }

            if (content.getBytes(StandardCharsets.UTF_8).length
                    > MAX_FILE_SIZE) {
                return "Content exceeds maximum allowed size";
            }

            Path path = workspaceService.resolvePath(filePath);

            Files.createDirectories(path.getParent());

            path = workspaceService.resolvePath(filePath);

            Files.writeString(path, content);

            return "File written: " + filePath;

        } catch (IOException | SecurityException e) {
            return "Unable to write file: access denied or invalid path";
        }
    }

    @Tool(description = "Edit specific text in an existing workspace file")
    public String editFile(
            String filePath,
            String oldText,
            String newText) {

        try {
            if (oldText == null || oldText.isEmpty() || newText == null) {
                return "Invalid replacement text";
            }

            Path path = workspaceService.resolvePath(filePath);

            if (!Files.isRegularFile(path, LinkOption.NOFOLLOW_LINKS)) {
                return "File not found or invalid file";
            }

            if (Files.size(path) > MAX_FILE_SIZE) {
                return "File exceeds maximum allowed size";
            }

            String content = Files.readString(path);

            if (!content.contains(oldText)) {
                return "Specified text was not found";
            }

            long resultLength = content.length();
            int position = 0;

            while ((position = content.indexOf(oldText, position)) != -1) {

                resultLength +=
                        (long) newText.length() - oldText.length();

                if (resultLength > MAX_FILE_SIZE) {
                    return "Updated file exceeds maximum allowed size";
                }

                position += oldText.length();
            }

            String updatedContent = content.replace(oldText, newText);

            if (updatedContent.getBytes(StandardCharsets.UTF_8).length
                    > MAX_FILE_SIZE) {
                return "Updated file exceeds maximum allowed size";
            }

            path = workspaceService.resolvePath(filePath);

            Files.writeString(path, updatedContent);

            return "File edited successfully: " + filePath;

        } catch (IOException | SecurityException e) {
            return "Unable to edit file: access denied or invalid path";
        }
    }

    @Tool(description = "Delete a file inside the workspace")
    public String deleteFile(String filePath) {

        try {
            Path path = workspaceService.resolvePath(filePath);

            if (!Files.isRegularFile(path, LinkOption.NOFOLLOW_LINKS)) {
                return "File not found or invalid file";
            }

            Files.delete(path);

            return "File deleted successfully: " + filePath;

        } catch (IOException | SecurityException e) {
            return "Unable to delete file";
        }
    }

    @Tool(description = "Delete an empty directory inside the workspace")
    public String deleteDirectory(String filePath) {

        try {
            Path path = workspaceService.resolvePath(filePath);

            if (!Files.isDirectory(path, LinkOption.NOFOLLOW_LINKS)) {
                return "Directory not found or invalid directory";
            }

            Files.delete(path);

            return "Directory deleted successfully: " + filePath;

        } catch (IOException | SecurityException e) {
            return "Unable to delete directory: access denied or directory not empty";
        }
    }

    private boolean containsText(Path path, String searchItem) {

        try {
            if (Files.size(path) > MAX_FILE_SIZE) {
                return false;
            }

            return Files.readString(path).contains(searchItem);

        } catch (IOException e) {
            return false;
        }
    }

    private boolean isSafePath(Path root, Path path) {

        try {
            workspaceService.resolvePath(
                    root.relativize(path).toString());

            return true;

        } catch (IOException | SecurityException e) {
            return false;
        }
    }

    private boolean isIgnored(Path root, Path path) {

        for (Path part : root.relativize(path)) {

            String name = part.toString();

            if (name.equals(".git") ||
                    name.equals("target") ||
                    name.equals(".idea") ||
                    name.equals("node_modules")) {

                return true;
            }
        }

        return false;
    }
}
