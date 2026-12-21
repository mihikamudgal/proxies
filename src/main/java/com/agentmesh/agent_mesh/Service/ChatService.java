package com.agentmesh.agent_mesh.Service;

import com.agentmesh.agent_mesh.DTO.ChatMsgReq;
import com.agentmesh.agent_mesh.Model.ChatMemory;
import com.agentmesh.agent_mesh.Model.ChatMsg;
import com.agentmesh.agent_mesh.Model.User;
import com.agentmesh.agent_mesh.Repo.ChatMsgRepo;
import com.agentmesh.agent_mesh.Repo.ChatRepo;
import com.agentmesh.agent_mesh.Repo.UserRepo;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ChatService {

    private final ChatRepo chatRepo;
    private final ChatMsgRepo chatMsgRepo;
    private final UserRepo userRepo;

    public ChatService(
            ChatRepo chatRepo,
            ChatMsgRepo chatMsgRepo,
            UserRepo userRepo) {

        this.chatRepo = chatRepo;
        this.chatMsgRepo = chatMsgRepo;
        this.userRepo = userRepo;
    }

    private User getUser(String email) {
        return userRepo.findByEmail(email)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.UNAUTHORIZED,
                                "User not found"));
    }

    private ChatMemory getOwnedChat(Long id, Long ownerId) {
        return chatRepo.findByIdAndOwner_Id(id, ownerId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Chat not found"));
    }

    @Transactional(readOnly = true)
    public List<ChatMemory> getAllChats(String email) {

        User user = getUser(email);

        return chatRepo.findByOwner_IdOrderByUpdatedAtDesc(
                user.getId());
    }

    @Transactional(readOnly = true)
    public ChatMemory getChat(Long id, String email) {

        User user = getUser(email);

        return getOwnedChat(id, user.getId());
    }

    @Transactional
    public ChatMemory createChat(
            String title,
            String agentId,
            String email) {

        User user = getUser(email);

        String safeTitle = (title == null || title.isBlank())
                ? "New Chat" : title.trim();

        ChatMemory chat = new ChatMemory(safeTitle, agentId);

        chat.setOwner(user);

        return chatRepo.save(chat);
    }

    @Transactional
    public ChatMsg addMessage(
            Long chatId,
            ChatMsgReq request,
            String email) {

        User user = getUser(email);

        if (request.content() == null ||
                request.content().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Message content cannot be empty");
        }

        ChatMemory chat = getOwnedChat(chatId, user.getId());

        ChatMsg message = new ChatMsg();

        message.setConversation(chat);
        message.setSender(request.sender());
        message.setAgentId(request.agentId());
        message.setAgentName(request.agentName());
        message.setAgentRole(request.agentRole());
        message.setAgentColor(request.agentColor());
        message.setContent(request.content());

        ChatMsg saved = chatMsgRepo.save(message);

        chat.setUpdatedAt(LocalDateTime.now());

        chatRepo.save(chat);

        return saved;
    }

    @Transactional
    public void deleteChat(Long id, String email) {

        User user = getUser(email);

        ChatMemory chat = getOwnedChat(id, user.getId());

        chatRepo.delete(chat);
    }
}