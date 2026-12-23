
package com.agentmesh.agent_mesh.Service;

import com.agentmesh.agent_mesh.Model.Agent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.util.Objects;
import java.util.stream.Collectors;

@Service
public class AgentExe {

    private static final Logger log =
            LoggerFactory.getLogger(AgentExe.class);

    private static final int MAX_MEMORY_RECORDS = 10;
    private static final int MAX_MEMORY_CHARS = 4000;

    private final ChatClient chatClient;
    private final AgentPrompt agentPrompt;
    private final MemoryService memoryService;
    private final AgentTool agentTool;

    public AgentExe(
            ChatClient.Builder chatClientBuilder,
            AgentPrompt agentPrompt,
            MemoryService memoryService,
            AgentTool agentTool
    ) {
        this.chatClient = chatClientBuilder.build();
        this.agentPrompt = agentPrompt;
        this.memoryService = memoryService;
        this.agentTool = agentTool;
    }

    public String execute(Agent agent, String question) {

        String memories = memoryService.getMemories(agent.getId())
                .stream()
                .limit(MAX_MEMORY_RECORDS)
                .map(memory -> memory.getContent())
                .filter(Objects::nonNull)
                .collect(Collectors.joining("\n"));

        if (memories.length() > MAX_MEMORY_CHARS) {
            memories = memories.substring(0, MAX_MEMORY_CHARS);
        }

        String prompt = agentPrompt.buildPrompt(
                agent,
                memories,
                question
        );

        Object[] tools = agentTool.getTools(agent.getId());

        log.info(
                "Agent execution | Agent ID: {} | Prompt chars: {} | Memory chars: {} | Tool objects: {}",
                agent.getId(),
                prompt.length(),
                memories.length(),
                tools.length
        );

        var request = chatClient.prompt(prompt);

        if (tools.length > 0) {
            request.tools(tools);
        }

        return request.call().content();
    }
}
