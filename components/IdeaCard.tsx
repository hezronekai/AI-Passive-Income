
import React from 'react';
import type { AutomationIdea } from '../types';

interface IdeaCardProps {
    idea: AutomationIdea;
}

const getPotentialColor = (potential: string) => {
    switch (potential?.toLowerCase()) {
        case 'high':
            return 'bg-green-500 text-green-900';
        case 'medium':
            return 'bg-yellow-500 text-yellow-900';
        case 'low':
            return 'bg-blue-500 text-blue-900';
        default:
            return 'bg-slate-500 text-slate-900';
    }
};

const SectionTitle: React.FC<{ children: React.ReactNode; icon: React.ReactNode }> = ({ children, icon }) => (
    <h4 className="flex items-center gap-2 text-md font-semibold text-cyan-400 mb-2">
        {icon}
        {children}
    </h4>
);

const WorkflowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0L7.86 5.45c-.4.24-.85.38-1.3.43L4.2 6.1c-1.63.18-2.28 2.23-1.07 3.28l1.9 1.65c.33.29.5.73.4 1.15l-.54 2.5c-.44 2.03 1.63 3.58 3.4 2.5l2.23-1.34c.45-.27.98-.27 1.43 0l2.23 1.34c1.77 1.08 3.84-.47 3.4-2.5l-.54-2.5c-.1-.42.07-.86.4-1.15l1.9-1.65c1.2-1.05.56-3.1-1.07-3.28l-2.36-.26c-.45-.05-.9-.19-1.3-.43L11.49 3.17zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
    </svg>
);

const ToolsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
    </svg>
);

export const IdeaCard: React.FC<IdeaCardProps> = ({ idea }) => {
    return (
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 flex flex-col h-full transform transition-all duration-300 hover:scale-105 hover:border-cyan-500/50 shadow-lg hover:shadow-cyan-500/10">
            <div className="flex-grow">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-slate-100 pr-2">{idea.title}</h3>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap ${getPotentialColor(idea.income_potential)}`}>
                        {idea.income_potential} Potential
                    </span>
                </div>
                <p className="text-slate-400 text-sm mb-6">{idea.description}</p>

                <div className="mb-6">
                    <SectionTitle icon={<WorkflowIcon />}>Workflow</SectionTitle>
                    <ul className="space-y-2">
                        {idea.workflow.map((step, i) => (
                            <li key={i} className="flex items-start text-sm text-slate-300">
                                <span className="text-cyan-400 font-bold mr-2">&#10140;</span>
                                <span className="flex-1">{step}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div>
                <SectionTitle icon={<ToolsIcon />}>Tools Required</SectionTitle>
                <div className="flex flex-wrap gap-2">
                    {idea.tools.map((tool, i) => (
                        <span key={i} className="bg-slate-700 text-slate-300 text-xs font-medium px-2.5 py-1 rounded-full">
                            {tool}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};
