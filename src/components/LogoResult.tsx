import React from 'react';
import Image from 'next/image';
import { LogoResult as ILogoResult } from '../lib/types';

interface LogoResultProps {
  result: ILogoResult;
  onReset: () => void;
}

const LogoResult: React.FC<LogoResultProps> = ({ result, onReset }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-lg mx-auto mt-8 text-center">
      <h2 className="text-2xl font-semibold mb-4">Your Generated Logo</h2>
      <div className="flex justify-center items-center p-4 border border-dashed border-gray-300 rounded-lg bg-gray-50 min-h-[300px]">
        <Image
          src={result.url}
          alt="Generated Logo"
          width={300}
          height={300}
          className="max-w-full h-auto"
        />
      </div>
      <p className="mt-4 text-gray-600">
        Prompt: {result.prompt}
      </p>
      <button
        onClick={onReset}
        className="mt-4 py-2 px-4 bg-gray-600 text-white rounded-md hover:bg-gray-700"
      >
        Generate Another
      </button>
    </div>
  );
};

export default LogoResult;