
import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="py-6 text-center border-b border-slate-800">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-transparent bg-clip-text">
                AI Passive Income Generator
            </h1>
            <p className="text-slate-400 mt-2">
                Instantly discover AI-powered automation ideas for your skills.
            </p>
        </header>
    );
};
