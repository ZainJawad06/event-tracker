import React, { useState } from 'react';
import { UnlockScreen } from './screens/UnlockScreen';
import { TrackerScreen } from './screens/TrackerScreen';

export const App: React.FC = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);

  return (
    <div className="w-full min-h-screen bg-[#12151A] text-[#F4F1EA]">
      {!isUnlocked ? (
        <UnlockScreen onUnlock={() => setIsUnlocked(true)} />
      ) : (
        <TrackerScreen />
      )}
    </div>
  );
};

export default App;
