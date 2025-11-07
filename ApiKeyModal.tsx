
import React, { useState } from 'react';

const KeyIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H5v-2H3v-2H1v-4a6 6 0 016-6h4a6 6 0 016 6z" />
    </svg>
);

interface ApiKeyModalProps {
    onClose: () => void;
    onSave: (apiKey: string) => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ onClose, onSave }) => {
    const [key, setKey] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (key.trim()) {
            onSave(key.trim());
            onClose();
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            aria-modal="true"
            role="dialog"
        >
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-8 border border-slate-200 dark:border-slate-700 w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
                <div className="text-center mb-6">
                    <KeyIcon className="w-12 h-12 text-teal-600 dark:text-teal-500 mx-auto mb-3" />
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Configuration de la clé API Google</h2>
                </div>
                
                <div className="bg-yellow-50 dark:bg-yellow-900/30 border-l-4 border-yellow-400 text-yellow-800 dark:text-yellow-300 p-4 mb-6 rounded-r-lg" role="alert">
                  <p className="font-bold">Recommandation de Sécurité</p>
                  <p className="text-sm">Pour une utilisation sécurisée et permanente, il est fortement recommandé de configurer votre clé API comme une <strong>variable d'environnement</strong> (<code>API_KEY</code>) dans votre service d'hébergement. Cela évite d'exposer votre clé.</p>
                </div>

                <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm">
                    Puisqu'aucune variable d'environnement n'a été détectée, vous pouvez entrer votre clé manuellement ci-dessous.
                    <br/>
                    <strong>Attention :</strong> Cette clé sera utilisée uniquement pour votre session actuelle et ne sera pas sauvegardée.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="api-key-input" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Clé API Google Gemini</label>
                        <input
                            id="api-key-input"
                            type="password"
                            value={key}
                            onChange={(e) => setKey(e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
                            placeholder="Entrez votre clé API ici"
                            required
                            autoFocus
                        />
                    </div>
                    
                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-slate-300 dark:border-slate-600 text-sm font-medium rounded-md shadow-sm text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400"
                        >
                            Fermer
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                        >
                            Utiliser cette clé pour la session
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ApiKeyModal;
