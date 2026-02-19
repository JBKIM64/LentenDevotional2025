import { useState } from 'react';
import DevotionalList from './components/DevotionalList';
import DevotionalDetail from './components/DevotionalDetail';
import AudioManager from './components/AudioManager';
import { Devotional } from './types/devotional';
import { AudioProvider } from './contexts/AudioContext';

type View = 'list' | 'detail' | 'admin';

export default function App() {
  const [view, setView] = useState<View>('list');
  const [selectedDevotional, setSelectedDevotional] = useState<Devotional | null>(null);
  const [currentWeek, setCurrentWeek] = useState<number>(1);

  const handleSelectDevotional = (devotional: Devotional, weekNumber: number) => {
    setSelectedDevotional(devotional);
    setCurrentWeek(weekNumber);
    setView('detail');
  };

  const handleBack = () => {
    setSelectedDevotional(null);
    setView('list');
  };

  const showAdmin = () => {
    setView('admin');
  };

  const hideAdmin = () => {
    setView('list');
  };

  if (view === 'admin') {
    return (
      <AudioProvider>
        <div>
          <div className="bg-amber-900 text-white p-4">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              <h2 className="text-xl font-bold">관리자 패널</h2>
              <button
                onClick={hideAdmin}
                className="px-4 py-2 bg-white text-amber-900 rounded-lg hover:bg-amber-50 transition-colors"
              >
                묵상 목록으로 돌아가기
              </button>
            </div>
          </div>
          <AudioManager />
        </div>
      </AudioProvider>
    );
  }

  if (view === 'detail' && selectedDevotional) {
    return (
      <AudioProvider>
        <DevotionalDetail
          devotional={selectedDevotional}
          onBack={handleBack}
          weekNumber={currentWeek}
        />
      </AudioProvider>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={showAdmin}
        className="fixed bottom-4 right-4 z-50 px-4 py-2 bg-amber-600 text-white rounded-lg shadow-lg hover:bg-amber-700 transition-colors"
      >
        오디오 관리
      </button>
      <DevotionalList onSelectDevotional={handleSelectDevotional} initialWeek={currentWeek} />
    </div>
  );
}
