
package com.agentmesh.agent_mesh.Service;

import com.agentmesh.agent_mesh.Model.Agent;
import org.springframework.stereotype.Service;

@Service
public class AiAgentService {

    private final AgentManager agentManager;
    private final AgentExe agentExe;
    private final AgentMap agentMap;

    public AiAgentService(
            AgentManager agentManager,
            AgentExe agentExe,
            AgentMap agentMap) {

        this.agentManager = agentManager;
        this.agentExe = agentExe;
        this.agentMap = agentMap;
    }

    public String ask(String question) {
        return ask(question, "auto");
    }

    public String ask(String question, String agentId) {

        Agent agent;

        if (agentId != null
                && !agentId.isBlank()
                && !agentId.equals("auto")) {

            agent = agentMap.getAgent(agentId);

            if (agent == null) {
                return "Agent was not found: " + agentId;
            }

        } else {
            agent = agentManager.routeByTask(question);
        }

        if (agent == null) {
            return "Agent was not found";
        }

        return agentExe.execute(agent, question);
    }

    public String delegate(String toAgent, String task) {
        throw new org.springframework.web.server.ResponseStatusException(
                org.springframework.http.HttpStatus.FORBIDDEN,
                "Agent delegation is currently disabled"
        );
    }
}
