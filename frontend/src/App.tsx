import React, { useState } from 'react';

function App() {
  const [file, setFile] = useState(null);
  const [jd, setJd] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!file || !jd) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('resume', file);
    formData.append('jobDescription', jd);
    
    try {
      const res = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      setResult(data.analysis);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2">🤖 AI Resume Match Analyzer</h1>
        <p className="text-center text-gray-600 mb-8">Built for Anteriad | Powered by GPT-4</p>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Upload Resume</h2>
            <input type="file" onChange={(e) => setFile(e.target.files[0])} className="mb-4" accept=".pdf,.docx,.txt" />
            <textarea rows={10} placeholder="Paste job description here..." value={jd} onChange={(e) => setJd(e.target.value)} className="w-full border rounded p-2" />
            <button onClick={handleAnalyze} disabled={loading} className="mt-4 w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:opacity-50">
              {loading ? 'Analyzing...' : 'Analyze Match'}
            </button>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Results</h2>
            {result && (
              <div>
                <div className="text-3xl font-bold text-center mb-4">Match Score: {result.matchScore}%</div>
                <div className="mb-3"><strong>✅ Matched:</strong> {result.matchedKeywords.join(', ')}</div>
                <div className="mb-3"><strong>❌ Missing:</strong> {result.missingKeywords.join(', ')}</div>
                <div className="mb-3"><strong>💡 Suggestions:</strong> {result.suggestions.join(', ')}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
