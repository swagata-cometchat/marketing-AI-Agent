# Mastra Campaign Performance Data Agent

Create a Mastra agent that pulls campaign performance data from advertising platforms through secure backend tools, providing comprehensive campaign analytics, metrics retrieval, and performance insights.

## What you'll build

- A chat agent (`campaignPerformanceAgent`) that analyzes campaign performance through backend API tools
- Backend tools for campaign analytics:
  - `get-campaign-metrics` - Retrieve campaign performance metrics and analytics data
  - `generate-analytics-report` - Generate detailed analytics reports with insights and recommendations
- A chat endpoint that handles campaign performance requests with tool-grounded responses

## Prerequisites

- Node.js installed (>=20.9.0)
- A Mastra project
- CometChat app (optional)
- Environment: `.env` with `OPENAI_API_KEY`

## Quickstart

1. Install dependencies and run locally:

```bash
npm install
npx mastra dev
```

2. Test the agent with various scenarios:

**Get campaign metrics:**
```bash
curl -s -X POST http://localhost:4111/api/agents/campaignPerformanceAgent/generate \
	-H 'Content-Type: application/json' \
	-d '{"messages":[{"role":"user","content":"Show me metrics for campaign CAMP-001"}]}'
```

**List all active campaigns:**
```bash
curl -s -X POST http://localhost:4111/api/agents/campaignPerformanceAgent/generate \
	-H 'Content-Type: application/json' \
	-d '{"messages":[{"role":"user","content":"List all active campaigns with their performance metrics"}]}'
```

**Filter campaigns by platform:**
```bash
curl -s -X POST http://localhost:4111/api/agents/campaignPerformanceAgent/generate \
	-H 'Content-Type: application/json' \
	-d '{"messages":[{"role":"user","content":"Show me all Google Ads campaigns"}]}'
```

**Generate analytics report:**
```bash
curl -s -X POST http://localhost:4111/api/agents/campaignPerformanceAgent/generate \
	-H 'Content-Type: application/json' \
	-d '{"messages":[{"role":"user","content":"Generate a weekly analytics report for campaign CAMP-001 with demographics and hourly data"}]}'
```

**Find high-performing campaigns:**
```bash
curl -s -X POST http://localhost:4111/api/agents/campaignPerformanceAgent/generate \
	-H 'Content-Type: application/json' \
	-d '{"messages":[{"role":"user","content":"List campaigns with ROAS above 4x"}]}'
```

**Campaign performance comparison:**
```bash
curl -s -X POST http://localhost:4111/api/agents/campaignPerformanceAgent/generate \
	-H 'Content-Type: application/json' \
	-d '{"messages":[{"role":"user","content":"Generate a monthly report for CAMP-002 with comparison to previous period"}]}'
```

**Budget analysis:**
```bash
curl -s -X POST http://localhost:4111/api/agents/campaignPerformanceAgent/generate \
	-H 'Content-Type: application/json' \
	-d '{"messages":[{"role":"user","content":"Show campaigns with budget between $20,000 and $50,000"}]}'
```

**Platform performance analysis:**
```bash
curl -s -X POST http://localhost:4111/api/agents/campaignPerformanceAgent/generate \
	-H 'Content-Type: application/json' \
	-d '{"messages":[{"role":"user","content":"Compare performance across different advertising platforms"}]}'
```

## Features

### Campaign Metrics Tool
- Retrieve individual campaign performance data
- Filter campaigns by platform, status, budget, and date ranges
- Sort campaigns by various metrics (ROAS, CTR, conversions, etc.)
- Calculate aggregate metrics across multiple campaigns
- Support for multiple advertising platforms:
  - Google Ads
  - Facebook Ads
  - LinkedIn Ads
  - TikTok Ads

### Analytics Report Tool
- Generate comprehensive performance reports
- Include demographic and device breakdowns
- Hourly performance analysis for optimization
- Keyword and placement performance data
- Performance insights with actionable recommendations
- Period-over-period comparisons
- Multiple report types (daily, weekly, monthly, custom)

### Key Performance Indicators
- **ROAS (Return on Ad Spend)**: Revenue generated per dollar spent
- **CTR (Click-Through Rate)**: Percentage of impressions that result in clicks
- **CPC (Cost Per Click)**: Average cost for each click
- **CPA (Cost Per Acquisition)**: Average cost for each conversion
- **Budget Utilization**: Percentage of budget spent
- **Performance Grades**: A+ to D rating based on ROAS

### Sample Data
The agent includes comprehensive mock data for testing:
- 4 sample campaigns across different platforms
- Detailed metrics including impressions, clicks, conversions, revenue
- Demographic breakdowns by age, gender, and location
- Device performance data (mobile, desktop, tablet)
- Hourly performance patterns
- Top-performing keywords and placements

## Campaign Data Structure

Each campaign includes:
- Basic info: ID, name, platform, status, dates
- Budget data: Total budget, amount spent, utilization percentage
- Performance metrics: Impressions, clicks, conversions, revenue
- Calculated KPIs: CTR, CPC, CPA, ROAS
- Targeting data: Audience, ad groups, keywords
- Time-based data: Start/end dates, last updated

## Use Cases

1. **Performance Monitoring**: Track campaign KPIs in real-time
2. **Budget Management**: Monitor spend and budget utilization
3. **Platform Comparison**: Compare performance across ad platforms
4. **Optimization Insights**: Get recommendations for improvement
5. **Reporting**: Generate comprehensive analytics reports
6. **Trend Analysis**: Identify performance patterns and trends
7. **Audience Analysis**: Understand demographic performance
8. **Time-based Analysis**: Optimize ad scheduling with hourly data

## Error Handling

The agent provides comprehensive error handling for:
- Invalid campaign IDs
- Missing or malformed data
- API connection issues
- Invalid date ranges
- Unsupported platforms or metrics

## Security & Best Practices

- All sensitive data is handled securely
- Input validation on all parameters
- Rate limiting considerations for production APIs
- Proper error messages without exposing internal details
- TypeScript for type safety and better development experience

ISC License - See package.json for details.