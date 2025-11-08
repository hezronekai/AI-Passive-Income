
export interface AutomationIdea {
    title: string;
    description: string;
    workflow: string[];
    income_potential: 'Low' | 'Medium' | 'High' | string;
    tools: string[];
}
