'use client';

import { useState, useEffect, useCallback } from 'react';

const Calculator = () => {
  const [input, setInput] = useState<string>('');
  const [result, setResult] = useState<string>('');
  const [history, setHistory] = useState<string[]>([]);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Handle button clicks
  const handleButtonClick = (value: string) => {
    if (value === '=') {
      try {
        // Replace trig functions with their Math equivalents
        let expression = input
          .replace(/sin\(/g, 'Math.sin(')
          .replace(/cos\(/g, 'Math.cos(')
          .replace(/tan\(/g, 'Math.tan(')
          .replace(/π/g, 'Math.PI')
          .replace(/e/g, 'Math.E')
          .replace(/\^/g, '**');

        // Evaluate the expression
        // Using Function constructor for safe evaluation
        const evalResult = Function(`return ${expression}`)();
        const formattedResult = parseFloat(evalResult.toFixed(10)).toString();
        
        // Add to history
        setHistory(prev => [`${input} = ${formattedResult}`, ...prev.slice(0, 9)]);
        setResult(formattedResult);
        setInput(formattedResult);
      } catch (error) {
        setResult('Error');
        setInput('');
      }
    } else if (value === 'C') {
      setInput('');
      setResult('');
    } else if (value === 'CE') {
      setInput(prev => prev.slice(0, -1));
    } else if (value === '±') {
      if (input.startsWith('-')) {
        setInput(prev => prev.slice(1));
      } else {
        setInput(prev => '-' + prev);
      }
    } else if (value === 'x²') {
      setInput(prev => `(${prev})**2`);
    } else if (value === '√') {
      setInput(prev => `Math.sqrt(${prev})`);
    } else {
      setInput(prev => prev + value);
    }
  };

  // Handle keyboard input
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    const { key } = event;
    
    // Map keyboard keys to calculator functions
    const keyMap: Record<string, string> = {
      '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
      '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
      '+': '+', '-': '-', '*': '*', '/': '/', '.': '.',
      'Enter': '=', '=': '=', 'Escape': 'C', 'Backspace': 'CE',
      's': 'sin(', 'c': 'cos(', 't': 'tan(',
      'p': 'π', 'e': 'e', '^': '^', 'r': '√('
    };

    if (key in keyMap) {
      event.preventDefault();
      handleButtonClick(keyMap[key]);
    }
  }, []);

  // Add keyboard event listener
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  // Apply dark mode class to body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Calculator buttons configuration
  const buttons = [
    [
      { label: 'C', value: 'C', className: 'bg-red-500 hover:bg-red-600 text-white' },
      { label: 'CE', value: 'CE', className: 'bg-red-500 hover:bg-red-600 text-white' },
      { label: '±', value: '±', className: 'bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-700' },
      { label: '÷', value: '/', className: 'bg-blue-500 hover:bg-blue-600 text-white' },
      { label: '×', value: '*', className: 'bg-blue-500 hover:bg-blue-600 text-white' },
    ],
    [
      { label: 'sin', value: 'sin(', className: 'bg-purple-500 hover:bg-purple-600 text-white' },
      { label: 'cos', value: 'cos(', className: 'bg-purple-500 hover:bg-purple-600 text-white' },
      { label: 'tan', value: 'tan(', className: 'bg-purple-500 hover:bg-purple-600 text-white' },
      { label: 'x²', value: 'x²', className: 'bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-700' },
      { label: '√', value: '√', className: 'bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-700' },
    ],
    [
      { label: '7', value: '7', className: 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' },
      { label: '8', value: '8', className: 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' },
      { label: '9', value: '9', className: 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' },
      { label: '-', value: '-', className: 'bg-blue-500 hover:bg-blue-600 text-white' },
      { label: '(', value: '(', className: 'bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-700' },
    ],
    [
      { label: '4', value: '4', className: 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' },
      { label: '5', value: '5', className: 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' },
      { label: '6', value: '6', className: 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' },
      { label: '+', value: '+', className: 'bg-blue-500 hover:bg-blue-600 text-white' },
      { label: ')', value: ')', className: 'bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-700' },
    ],
    [
      { label: '1', value: '1', className: 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' },
      { label: '2', value: '2', className: 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' },
      { label: '3', value: '3', className: 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' },
      { label: '=', value: '=', className: 'bg-green-500 hover:bg-green-600 text-white row-span-2 h-full' },
      { label: 'π', value: 'π', className: 'bg-yellow-500 hover:bg-yellow-600 text-white' },
    ],
    [
      { label: '0', value: '0', className: 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 col-span-2 w-full' },
      { label: '.', value: '.', className: 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600' },
      { label: 'e', value: 'e', className: 'bg-yellow-500 hover:bg-yellow-600 text-white' },
    ],
  ];

  return (
    <div className={`w-full max-w-md rounded-2xl p-6 shadow-xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Theme Toggle Button */}
      <button 
        onClick={toggleDarkMode}
        className="theme-toggle absolute top-4 right-4"
        aria-label="Toggle dark mode"
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      {/* Display */}
      <div className="mb-4">
        <div className={`display ${darkMode ? 'dark' : ''}`}>
          {input || '0'}
        </div>
        {result && (
          <div className={`text-right text-xl font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            = {result}
          </div>
        )}
      </div>

      {/* History Panel */}
      {history.length > 0 && (
        <div className={`mb-4 p-3 rounded-lg max-h-32 overflow-y-auto ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
          <h3 className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>History</h3>
          {history.map((item, index) => (
            <div 
              key={index} 
              className={`text-sm history-item ${darkMode ? 'dark' : ''}`}
            >
              {item}
            </div>
          ))}
        </div>
      )}

      {/* Calculator Buttons */}
      <div className="grid grid-cols-5 gap-2">
        {buttons.map((row, rowIndex) => (
          row.map((button, colIndex) => (
            <button
              key={`${rowIndex}-${colIndex}`}
              onClick={() => handleButtonClick(button.value)}
              className={`calculator-button h-14 ${button.className}`}
            >
              {button.label}
            </button>
          ))
        ))}
      </div>
    </div>
  );
};

export default Calculator;