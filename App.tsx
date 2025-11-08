
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { IdeaCard } from './components/IdeaCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { Footer } from './components/Footer';
import { generateAutomationIdeas } from './services/geminiService';
import type { AutomationIdea } from './types';

const App: React.FC = () => {
    const [userInput, setUserInput] = useState<string>('');
    const [ideas, setIdeas] = useState<AutomationIdea[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = useCallback(async (event: React.FormEvent) => {
        event.preventDefault();
        if (!userInput.trim() || isLoading) return;

        setIsLoading(true);
        setError(null);
        setIdeas([]);

        try {
            const result = await generateAutomationIdeas(userInput);
            setIdeas(result);
        } catch (err) {
            console.error(err);
            setError('Failed to generate ideas. The model may be overloaded. Please try again in a moment.');
        } finally {
            setIsLoading(false);
        }
    }, [userInput, isLoading]);
    
    const SparkleIcon: React.FC<{className?: string}> = ({className}) => (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.75.75v3.546a.75.75 0 01-1.5 0V5.25A.75.75 0 019 4.5zM12.75 8.663a.75.75 0 00-1.5 0V12a.75.75 0 001.5 0V8.663zM16.5 4.5a.75.75 0 01.75.75v3.546a.75.75 0 01-1.5 0V5.25a.75.75 0 01.75-.75zM21 12a.75.75 0 01-.75.75h-3.546a.75.75 0 010-1.5H20.25A.75.75 0 0121 12zM15.337 15.75a.75.75 0 000 1.5h3.546a.75.75 0 000-1.5h-3.546zM12 16.5a.75.75 0 01.75.75v3.546a.75.75 0 11-1.5 0V17.25a.75.75 0 01.75-.75zM8.663 12.75a.75.75 0 00-1.5 0V16.5a.75.75 0 001.5 0v-3.75zM4.5 9a.75.75 0 01.75.75v3.546a.75.75 0 01-1.5 0V9.75A.75.75 0 014.5 9z" clipRule="evenodd" />
            <path d="M12 1.5a.75.75 0 01.75.75V3a.75.75 0 01-1.5 0V2.25A.75.75 0 0112 1.5zM3 12a.75.75 0 01.75-.75H4.5a.75.75 0 010 1.5H3.75A.75.75 0 013 12zM12 21a.75.75 0 01-.75-.75V19.5a.75.75 0 011.5 0v.75a.75.75 0 01-.75.75zM19.5 12a.75.75 0 01.75.75v.75a.75.75 0 01-1.5 0v-.75a.75.75 0 01.75-.75zM4.055 4.055a.75.75 0 011.06 0l1.252 1.252a.75.75 0 01-1.06 1.06L4.055 5.115a.75.75 0 010-1.06zM17.632 4.055a.75.75 0 011.06 1.06l-1.252 1.252a.75.75 0 01-1.06-1.06l1.252-1.252zM5.115 17.632a.75.75 0 011.06 1.06l-1.252 1.252a.75.75 0 01-1.06-1.06l1.252-1.252zM18.692 17.632a.75.75 0 011.06 1.06l-1.252 1.252a.75.75 0 01-1.06-1.06l1.252-1.252z" />
        </svg>
    );

    const InitialStateDisplay = () => (
        <div className="text-center p-8 bg-slate-800/50 rounded-lg max-w-2xl mx-auto">
            <SparkleIcon className="w-16 h-16 text-cyan-400 mx-auto mb-4"/>
            <h2 className="text-2xl font-bold text-slate-100 mb-2">Unlock Your Passive Income Potential</h2>
            <p className="text-slate-400">
                Enter your skills, hobbies, or interests above. Our AI will brainstorm automated workflows to help you generate passive income immediately.
            </p>
            <p className="text-slate-500 mt-4 text-sm">Example: "I'm good at graphic design and social media."</p>
        </div>
    );

    return (
        <div className="min-h-screen flex flex-col bg-slate-900 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8">
                <form onSubmit={handleSubmit} className="max-w-3xl mx-auto mb-12">
                    <div className="relative">
                        <textarea
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            placeholder="Describe your skills or interests... (e.g., writing, python, video editing)"
                            className="w-full h-28 p-4 pr-32 bg-slate-800/50 border border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none resize-none transition-all duration-300 placeholder-slate-500"
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !userInput.trim()}
                            className="absolute top-1/2 right-4 -translate-y-1/2 flex items-center justify-center gap-2 px-6 py-3 bg-cyan-600 text-white font-semibold rounded-lg shadow-lg hover:bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100"
                        >
                            {isLoading ? 'Generating...' : 'Generate'}
                             {!isLoading && <SparkleIcon className="w-5 h-5"/>}
                        </button>
                    </div>
                </form>

                <div className="max-w-5xl mx-auto">
                    {isLoading && <LoadingSpinner />}
                    {error && <p className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</p>}
                    {!isLoading && !error && ideas.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {ideas.map((idea, index) => (
                                <IdeaCard key={index} idea={idea} />
                            ))}
                        </div>
                    )}
                     {!isLoading && !error && ideas.length === 0 && <InitialStateDisplay />}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;
