import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { marked } from 'marked';
import { GoogleAILogo } from './icons/GoogleAILogo';
import PromptInput from './PromptInput';
import { CopyIcon } from './icons/CopyIcon';
import { ClipboardCheckIcon } from './icons/ClipboardCheckIcon';
import { RefreshIcon } from './icons/RefreshIcon';

interface Message {
  role: 'user' | 'model';
  content: string;
  isError?: boolean;
}

interface ChatViewProps {
  initialPrompt: string;
}

const ChatView: React.FC<ChatViewProps> = ({ initialPrompt }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedMessageIndex, setCopiedMessageIndex] = useState<number | null>(null);
  const chatRef = useRef<Chat | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
    chatRef.current = ai.chats.create({
      model: 'gemini-2.5-flash',
    });
    sendMessage(initialPrompt);
  // This effect should run only once with the initial prompt.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleCopy = (content: string, index: number) => {
    navigator.clipboard.writeText(content);
    setCopiedMessageIndex(index);
    setTimeout(() => {
      setCopiedMessageIndex(null);
    }, 2000);
  };

  const sendMessage = async (prompt: string, isRetry = false) => {
    if (isLoading || !chatRef.current) return;

    setIsLoading(true);

    if (isRetry) {
        setMessages((prevMessages) => {
            const newMessages = [...prevMessages];
            const lastMessage = newMessages[newMessages.length - 1];
            if (lastMessage.role === 'model' && lastMessage.isError) {
              lastMessage.content = '';
              lastMessage.isError = false;
            }
            return newMessages;
        });
    } else {
        setMessages((prevMessages) => [
            ...prevMessages,
            { role: 'user', content: prompt },
            { role: 'model', content: '' },
        ]);
    }


    try {
      const result = await chatRef.current.sendMessageStream({ message: prompt });

      for await (const chunk of result) {
        const chunkText = chunk.text;
        setMessages((prevMessages) => {
          const newMessages = [...prevMessages];
          const lastMessage = newMessages[newMessages.length - 1];
          if (lastMessage.role === 'model') {
            lastMessage.content += chunkText;
          }
          return newMessages;
        });
      }
    } catch (error) {
      console.error('An error occurred while sending message:', error);
      setMessages((prevMessages) => {
        const newMessages = [...prevMessages];
        const lastMessage = newMessages[newMessages.length - 1];
        if (lastMessage.role === 'model') {
          lastMessage.content =
            'Sorry, something went wrong. Please try again.';
          lastMessage.isError = true;
        }
        return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleRetry = () => {
    const lastUserMessage = [...messages].filter(m => m.role === 'user').pop();
    if (lastUserMessage) {
      sendMessage(lastUserMessage.content, true);
    }
  };

  const parseMarkdown = (text: string) => {
    const rawMarkup = marked.parse(text, { gfm: true, breaks: true, silent: true });
    return { __html: rawMarkup as string };
  };

  return (
    <div className="flex h-full max-h-screen flex-1 flex-col items-center justify-center">
      <div className="flex h-full w-full max-w-4xl flex-col">
        <div ref={chatContainerRef} className="flex-grow space-y-8 overflow-y-auto p-4 md:p-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex items-start gap-3 ${
                message.role === 'user' ? 'justify-end' : ''
              }`}
            >
              {message.role === 'model' && (
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-neutral-800">
                  <GoogleAILogo className="h-5 w-5" />
                </div>
              )}
              
              <div className={`flex max-w-2xl flex-col ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                    className={`rounded-2xl p-4 ${
                    message.role === 'user'
                        ? 'bg-blue-500 text-white'
                        : message.isError
                        ? 'bg-red-900/50 text-red-300'
                        : 'bg-neutral-800 text-neutral-300'
                    }`}
                >
                    {message.role === 'model' &&
                    isLoading &&
                    index === messages.length - 1 &&
                    message.content === '' ? (
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-neutral-500"></span>
                        <span className="h-2 w-2 animate-pulse rounded-full bg-neutral-500 [animation-delay:0.2s]"></span>
                        <span className="h-2 w-2 animate-pulse rounded-full bg-neutral-500 [animation-delay:0.4s]"></span>
                    </div>
                    ) : (
                    message.role === 'model' && !message.isError
                    ? <div className="prose max-w-none" dangerouslySetInnerHTML={parseMarkdown(message.content)} />
                    : <p className="whitespace-pre-wrap">{message.content}</p>
                    )}
                </div>

                {message.role === 'model' && message.content && (!isLoading || index < messages.length - 1) && (
                  <div className="mt-2">
                    {message.isError ? (
                       <button
                         onClick={handleRetry}
                         className="flex items-center gap-1.5 rounded-md bg-neutral-800/80 px-2 py-1 text-xs text-neutral-400 ring-1 ring-inset ring-neutral-700 transition-colors hover:bg-neutral-700/80"
                         aria-label="Retry sending message"
                       >
                         <RefreshIcon className="h-3 w-3" />
                         <span>Retry</span>
                       </button>
                    ) : (
                        <button
                            onClick={() => handleCopy(message.content, index)}
                            className="flex items-center gap-1.5 rounded-md bg-neutral-800/80 px-2 py-1 text-xs text-neutral-400 ring-1 ring-inset ring-neutral-700 transition-colors hover:bg-neutral-700/80"
                            aria-label="Copy message"
                        >
                            {copiedMessageIndex === index ? (
                                <>
                                    <ClipboardCheckIcon className="h-3 w-3 text-green-400" />
                                    <span>Copied!</span>
                                </>
                            ) : (
                                <>
                                    <CopyIcon className="h-3 w-3" />
                                    <span>Copy</span>
                                </>
                            )}
                        </button>
                    )}
                  </div>
                )}
              </div>

              {message.role === 'user' && (
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-neutral-700 font-semibold text-neutral-300">
                  U
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-auto shrink-0 px-4 pb-4">
          <PromptInput onSubmit={sendMessage} disabled={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default ChatView;