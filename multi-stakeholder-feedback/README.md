# Multi-Stakeholder Feedback Coordinator Agent

A Mastra-powered AI agent that coordinates and gathers feedback from multiple stakeholders for projects, decisions, and initiatives by intelligently routing requests to appropriate stakeholders and consolidating their input.

## What you'll build

- A feedback coordinator that analyzes requests and determines relevant stakeholders
- Intelligent routing to appropriate stakeholders:
  - **Project Manager** for project planning, timelines, and resource coordination
  - **Technical Lead** for technical feasibility, architecture, and implementation concerns
  - **Business Stakeholder** for business value, market impact, and strategic alignment
- Automated feedback consolidation with prioritized recommendations
- Comprehensive stakeholder coordination workflow

## Features

- 🎯 **Smart Stakeholder Selection**: Automatically determines which stakeholders to consult based on request content
- 🔄 **Multi-Stakeholder Coordination**: Gathers feedback from project managers, technical leads, and business stakeholders
- 📊 **Feedback Consolidation**: Combines all stakeholder input into actionable recommendations
- ⚡ **Priority Classification**: Classifies requests and recommendations by priority (low, medium, high)
- 📋 **Comprehensive Reporting**: Provides detailed feedback summaries and next steps
- 🎨 **Flexible Consultation**: Allows explicit stakeholder selection or automatic determination

## Prerequisites

- Node.js 20.9.0 or higher
- OpenAI API key
- Basic understanding of Mastra framework

## Quickstart

1. Install dependencies and run locally:

```bash
cd multi-stakeholder-feedback
npm install
npx mastra dev
```

2. Test the multi-stakeholder feedback coordinator (agent id is `multiStakeholderFeedbackCoordinatorAgent`):

### New feature development request:
```bash
curl -s -X POST http://localhost:4111/api/agents/multiStakeholderFeedbackCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"We want to develop a new customer API integration feature for our platform"}]}'
```

### Technical architecture decision:
```bash
curl -s -X POST http://localhost:4111/api/agents/multiStakeholderFeedbackCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"Should we migrate our database to a microservices architecture?"}]}'
```

### Business strategy initiative:
```bash
curl -s -X POST http://localhost:4111/api/agents/multiStakeholderFeedbackCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"We are considering expanding to the European market - need stakeholder input"}]}'
```

The response includes feedback from relevant stakeholders, consolidated recommendations, and a summary line like `(Stakeholders: [list] | Priority: [priority] | Approval: yes/no)`.

## How it works

1. **Request Analysis**: The coordinator analyzes the request to understand scope, type, and complexity
2. **Stakeholder Selection**: Automatically determines which stakeholders should provide input based on:
   - Technical keywords → Technical Lead
   - Business keywords → Business Stakeholder
   - Project keywords → Project Manager
3. **Feedback Gathering**: Collects input from each relevant stakeholder with their specific perspective
4. **Consolidation**: Combines all feedback into prioritized recommendations and actionable next steps

## Stakeholder Roles

### Project Manager (Alex Rodriguez)
- **Focus**: Project planning, timelines, resource coordination
- **Provides**: Project feasibility, timeline impact, resource requirements
- **Concerns**: Scope management, team capacity, delivery milestones
- **Recommendations**: Project structure, planning processes, risk mitigation

### Technical Lead (Sarah Chen)
- **Focus**: Technical feasibility, architecture, implementation
- **Provides**: Technical complexity assessment, security implications
- **Concerns**: Scalability, maintainability, technical debt
- **Recommendations**: Architecture decisions, development practices, technical standards

### Business Stakeholder (Jennifer Walsh)
- **Focus**: Business value, market impact, strategic alignment
- **Provides**: ROI analysis, customer impact, market positioning
- **Concerns**: Business risks, competitive advantages, compliance
- **Recommendations**: Business strategy, market approach, success metrics

## API Endpoints

- `POST /api/agents/multiStakeholderFeedbackCoordinatorAgent/generate` — Coordinate stakeholder feedback

Expected local base: `http://localhost:4111/api`

## Project Structure

```
multi-stakeholder-feedback/
├── src/mastra/
│   ├── index.ts                                    # Main Mastra configuration
│   ├── agents/
│   │   ├── multi-stakeholder-feedback-coordinator-agent.ts  # Main coordination logic
│   │   ├── project-manager-agent.ts                       # Project manager feedback
│   │   ├── technical-lead-agent.ts                        # Technical lead feedback
│   │   └── business-stakeholder-agent.ts                  # Business stakeholder feedback
│   ├── tools/
│   │   └── multi-stakeholder-feedback-tool.ts             # Feedback coordination tool
│   └── workflows/
│       └── multi-stakeholder-feedback-workflow.ts         # Coordination workflow
├── package.json                                    # Project dependencies
├── tsconfig.json                                   # TypeScript configuration
└── README.md                                      # This file
```

## Environment Variables

Create a `.env` file in the root directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

## Sample Responses

### Technical Feature Request
```json
{
  "message": "I've coordinated feedback from 3 key stakeholders regarding your new customer api integration feature. All stakeholders have provided their input with 2 areas requiring attention, and we have a consolidated set of recommendations to move forward effectively.",
  "stakeholdersConsulted": [
    "Alex Rodriguez (Project Manager)",
    "Sarah Chen (Technical Lead)",
    "Jennifer Walsh (Business Stakeholder)"
  ],
  "overallApproval": true,
  "feedbackSummary": {
    "projectManager": {
      "stakeholder": "Alex Rodriguez, Project Manager",
      "feedback": "From a project management perspective, this new customer api integration feature requires careful consideration of timeline, resources, and scope...",
      "priority": "medium",
      "concerns": [],
      "recommendations": [
        "Define clear scope boundaries",
        "Establish change management process"
      ],
      "requestId": "PM-1758541234567"
    },
    "technicalLead": {
      "stakeholder": "Sarah Chen, Technical Lead",
      "feedback": "From a technical perspective, this new customer api integration feature is feasible but requires careful attention to architecture, security, and scalability...",
      "priority": "medium",
      "concerns": [
        "API integration complexity requires careful design"
      ],
      "recommendations": [
        "Design comprehensive API documentation",
        "Implement proper error handling and retry mechanisms"
      ],
      "requestId": "TL-1758541234568"
    }
  },
  "priority": "medium",
  "consolidatedRecommendations": [
    "Define clear scope boundaries",
    "Establish change management process",
    "Design comprehensive API documentation",
    "Implement proper error handling and retry mechanisms"
  ],
  "nextSteps": [
    "Review consolidated feedback from all stakeholders",
    "Prioritize recommendations based on impact and feasibility",
    "Schedule project planning session with PM",
    "Conduct technical design review",
    "Align on business objectives and success metrics",
    "Address identified concerns and risk mitigation",
    "Create detailed action plan with timeline",
    "Schedule follow-up stakeholder review meeting"
  ],
  "requestId": "COORD-1758541234569"
}
```

## Connect to CometChat

1. In CometChat Dashboard → AI Agents, set Provider = Mastra
2. Agent ID = `multiStakeholderFeedbackCoordinatorAgent`
3. Deployment URL = your public `/api/agents/multiStakeholderFeedbackCoordinatorAgent/generate`
4. Enable and save

## Testing Scenarios

### Test Automatic Stakeholder Selection
```bash
curl -X POST http://localhost:4111/api/agents/multiStakeholderFeedbackCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"We need feedback on implementing a new payment system"}]}'
```

### Test Technical Focus
```bash
curl -X POST http://localhost:4111/api/agents/multiStakeholderFeedbackCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"Should we refactor our database architecture for better performance?"}]}'
```

### Test Business Focus
```bash
curl -X POST http://localhost:4111/api/agents/multiStakeholderFeedbackCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"We are considering a new pricing strategy to increase revenue"}]}'
```

### Test High Priority Request
```bash
curl -X POST http://localhost:4111/api/agents/multiStakeholderFeedbackCoordinatorAgent/generate \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"Urgent: Critical security vulnerability needs immediate attention"}]}'
```

## Troubleshooting

- **Wrong stakeholders**: Check keyword detection logic in `multi-stakeholder-feedback-coordinator-agent.ts`
- **Agent not found**: Verify agent registration in `index.ts`
- **No response**: Check server logs and ensure all dependencies are installed
- **OpenAI errors**: Verify your API key is valid and has sufficient credits

## Customization

### Adding New Stakeholders
1. Create new stakeholder agent in `agents/` directory
2. Add to the coordinator's `determineStakeholders` method
3. Update schemas and interfaces to include new stakeholder type

### Modifying Stakeholder Logic
Update the `determineStakeholders` method in `MultiStakeholderFeedbackCoordinatorAgent` class to adjust which stakeholders are consulted based on different keywords or criteria.

### Customizing Feedback Content
Modify individual stakeholder agents to adjust:
- Feedback focus areas
- Concern identification
- Recommendation types
- Stakeholder personas and names

### Adding Priority Rules
Update the `calculateOverallPriority` method to include additional priority determination logic based on:
- Request urgency indicators
- Business impact keywords
- Technical complexity markers

## Performance Considerations

- **Response Time**: Feedback coordination typically completes in 2-5 seconds
- **Concurrent Requests**: Each stakeholder consultation runs sequentially
- **Rate Limits**: Respect OpenAI API rate limits for production use
- **Scalability**: Consider caching for repeated similar requests

## Security & Compliance

- **Data Privacy**: Secure handling of project and business information
- **Access Control**: Implement proper authorization for sensitive feedback
- **Audit Trails**: Log all feedback requests and stakeholder consultations
- **Confidentiality**: Ensure stakeholder feedback remains appropriate for request context

## License

ISC

## Support

For issues and questions:
- Check the troubleshooting section above
- Review Mastra documentation: [https://mastra.ai/docs](https://mastra.ai/docs)
- Verify your environment setup and API keys