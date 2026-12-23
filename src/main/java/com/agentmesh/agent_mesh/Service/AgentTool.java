
package com.agentmesh.agent_mesh.Service;

import com.agentmesh.agent_mesh.Tools.FileSystem;
import org.springframework.stereotype.Service;

@Service
public class AgentTool {

    private final FileSystem fileSystem;

    public AgentTool(FileSystem fileSystem) {
        this.fileSystem = fileSystem;
    }

    public Object[] getTools(String agentId) {

        if ("software-agent".equals(agentId)) {
            return new Object[]{
                    fileSystem
            };
        }

        if ("designer-agent".equals(agentId)) {
            return new Object[]{
                    fileSystem
            };
        }

        if ("ops-agent".equals(agentId)) {
            return new Object[]{};
        }

        return new Object[]{};
    }
}
