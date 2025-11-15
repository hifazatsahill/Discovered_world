
import React, { useState, useEffect } from 'react';
import { monitoringAgentDispatcher } from '../services/agentService';
import { MovieIcon, UploadIcon } from './icons/Icons';

// Helper to convert file to base64
const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = error => reject(error);
});


const VeoAnimation: React.FC = () => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
    const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [apiKeySelected, setApiKeySelected] = useState(false);
    
    useEffect(() => {
        const checkApiKey = async () => {
            if (window.aistudio && await window.aistudio.hasSelectedApiKey()) {
                setApiKeySelected(true);
            }
        };
        checkApiKey();
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            setPreviewUrl(URL.createObjectURL(file));
            setGeneratedVideoUrl(null);
            setError(null);
        }
    };

    const handleSelectKey = async () => {
        if (window.aistudio) {
            await window.aistudio.openSelectKey();
            // Assume success and let the API call handle failure
            setApiKeySelected(true); 
            setError(null);
        }
    };
    
    const handleGenerate = async () => {
        if (!imageFile) {
            setError('Please upload an image first.');
            return;
        }

        if (!apiKeySelected) {
            setError('Please select an API key to proceed.');
            return;
        }

        setIsLoading(true);
        setLoadingMessage('Preparing your animation... this can take a few minutes.');
        setError(null);
        setGeneratedVideoUrl(null);
        
        try {
            const imageBase64 = await toBase64(imageFile);
            
            const response = await monitoringAgentDispatcher({
                intent: 'generateVeoVideo',
                payload: {
                    imageBase64,
                    mimeType: imageFile.type,
                    aspectRatio,
                }
            });

            // FIX: Cast the dispatcher result to the expected type for the 'generateVeoVideo' intent
            // and use a type guard ('in') to safely access properties, resolving type errors.
            const result = response.result as { videoUrl: string } | { error: string };
            if ('error' in result) {
                // Specific error handling for API key not found
                if (result.error.includes("Requested entity was not found")) {
                     setError("Your API key is invalid or not configured for Veo. Please select a valid key.");
                     setApiKeySelected(false);
                } else {
                    setError(result.error);
                }
            } else {
                 setGeneratedVideoUrl(result.videoUrl);
            }
        } catch (err: any) {
            setError(err.message || 'An unknown error occurred.');
            if (err.message.includes("Requested entity was not found")) {
                setApiKeySelected(false);
            }
        } finally {
            setIsLoading(false);
            setLoadingMessage('');
        }
    };

    return (
        <div className="container mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Animate Images with Veo</h2>
                <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Bring your photos to life. Upload an image and let our AI generate a stunning video animation.</p>
            </div>

            <div className="max-w-4xl mx-auto bg-gray-800 p-8 rounded-lg shadow-2xl">
                {!apiKeySelected && (
                    <div className="text-center p-4 mb-6 bg-yellow-500/20 text-yellow-300 rounded-lg">
                        <p className="mb-2">This feature requires a Google AI API key with the Veo model enabled.</p>
                        <p className="text-sm mb-4">Video generation is a billable feature. Please review <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">billing information</a>.</p>
                        <button onClick={handleSelectKey} className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-lg shadow-lg hover:bg-purple-700 transition-transform transform hover:scale-105 duration-300">
                            Select API Key
                        </button>
                    </div>
                )}

                <div className="grid md:grid-cols-2 gap-8 items-start">
                    {/* Input Column */}
                    <div>
                        <div className="mb-6">
                            <label htmlFor="file-upload" className="block text-lg font-medium text-white mb-2">1. Upload Your Image</label>
                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
                                <div className="space-y-1 text-center">
                                    {previewUrl ? (
                                        <img src={previewUrl} alt="Preview" className="mx-auto h-48 w-auto rounded-md object-contain" />
                                    ) : (
                                        <>
                                            <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                                            <div className="flex text-sm text-gray-500">
                                                <label htmlFor="file-upload" className="relative cursor-pointer bg-gray-700 rounded-md font-medium text-purple-400 hover:text-purple-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-gray-800 focus-within:ring-purple-500 px-2">
                                                    <span>Upload a file</span>
                                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/png, image/jpeg" onChange={handleFileChange} />
                                                </label>
                                                <p className="pl-1">or drag and drop</p>
                                            </div>
                                            <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                        
                        <div className="mb-6">
                            <label className="block text-lg font-medium text-white mb-2">2. Choose Aspect Ratio</label>
                            <div className="flex space-x-4">
                                {(['16:9', '9:16'] as const).map(ratio => (
                                    <button
                                        key={ratio}
                                        onClick={() => setAspectRatio(ratio)}
                                        className={`px-4 py-2 rounded-md font-semibold transition-colors w-full ${aspectRatio === ratio ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                                    >
                                        {ratio} {ratio === '16:9' ? '(Landscape)' : '(Portrait)'}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={handleGenerate}
                            disabled={isLoading || !imageFile || !apiKeySelected}
                            className="w-full flex items-center justify-center px-8 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-lg hover:bg-purple-700 transition-transform transform hover:scale-105 duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                        >
                            <MovieIcon className="h-5 w-5 mr-2" />
                            {isLoading ? 'Generating...' : '3. Generate Video'}
                        </button>
                    </div>

                    {/* Output Column */}
                    <div className="flex items-center justify-center bg-gray-900 rounded-md min-h-[300px] h-full">
                        {isLoading ? (
                            <div className="text-center p-4">
                                <svg className="animate-spin h-10 w-10 text-white mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <p className="mt-4 text-lg text-white">{loadingMessage}</p>
                            </div>
                        ) : error ? (
                            <div className="text-center p-4 text-red-400">
                                <p><strong>Error:</strong> {error}</p>
                            </div>
                        ) : generatedVideoUrl ? (
                            <video src={generatedVideoUrl} controls autoPlay loop className="w-full h-full rounded-md object-contain" />
                        ) : (
                            <div className="text-center text-gray-500 p-4">
                                <p>Your generated video will appear here.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VeoAnimation;