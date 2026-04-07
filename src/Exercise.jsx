import { useState, useEffect, useRef } from 'react';
import { X, Star, Heart, CheckCircle2, AlertCircle, ArrowRight, Volume2 } from 'lucide-react';
import './App.css';
import { exercises, gameTypes } from './gameData.js';

const precalculatedParticles = [...Array(20)].map(() => ({
  '--delay': `${Math.random() * 0.5}s`,
  '--x': `${Math.random() * 100 - 50}%`,
  '--y': `${Math.random() * 100 - 50}%`,
  '--rotation': `${Math.random() * 360}deg`
}));

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function Exercise({ onComplete, onExit, levelType, subgroup, exercise: singleExercise, startIndex = 0 }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [selectedOption, setSelectedOption] = useState(null);
  const [status, setStatus] = useState('idle');
  const [stars, setStars] = useState(0);
  const [lives, setLives] = useState(3);
  const [attempts, setAttempts] = useState(0);
  const [showSuccessEffect, setShowSuccessEffect] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const synthRef = useRef(null);

  let rawExercises = [];
  if (singleExercise) {
    rawExercises = [singleExercise];
  } else if (subgroup && exercises[levelType]?.[subgroup]) {
    rawExercises = exercises[levelType][subgroup];
  } else if (exercises[levelType]) {
    rawExercises = Array.isArray(exercises[levelType]) 
      ? exercises[levelType] 
      : Object.values(exercises[levelType]).flat();
  }

  const [currentExercises, setCurrentExercises] = useState(() => shuffleArray(rawExercises));

  useEffect(() => {
    setCurrentExercises(shuffleArray(rawExercises));
  }, [levelType, subgroup]);

  useEffect(() => {
    synthRef.current = window.speechSynthesis;
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
  }, [currentIndex]);

  useEffect(() => {
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
        setIsSpeaking(false);
      }
    };
  }, []);

  const speakText = (text) => {
    if (!synthRef.current) return;
    
    synthRef.current.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.85;
    utterance.pitch = 1.1;
    
    const voices = synthRef.current.getVoices();
    const ptVoice = voices.find(v => v.lang.includes('pt') && v.name.includes('Brazilian')) || 
                   voices.find(v => v.lang.includes('pt')) ||
                   voices[0];
    if (ptVoice) utterance.voice = ptVoice;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    synthRef.current.speak(utterance);
  };

  const stopSpeaking = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  const handleSpeakQuestion = () => {
    const task = currentTask;
    let textToSpeak = '';
    
    if (task.type === 'odd-one') {
      textToSpeak = `${task.question} Observe os itens: ${task.items.join(', ')}. Escolha a resposta correta!`;
    } else if (task.type === 'true-false') {
      textToSpeak = `${task.question} Pense com calma e responda se é verdadeiro ou falso!`;
    } else if (task.type === 'logic') {
      textToSpeak = `${task.question} Leia com atenção e pense bem antes de responder!`;
    } else {
      textToSpeak = `${task.question}`;
      if (task.items) {
        textToSpeak += `. Os itens são: ${task.items.join(', ')}`;
      }
      textToSpeak += '. Qual é a resposta correta?';
    }
    
    speakText(textToSpeak);
  };

  const handleSpeakFeedback = (correct) => {
    if (correct) {
      speakText('Muito bem! Você acertou! Vamos para a próxima!');
    } else {
      const correctAnswer = typeof currentTask.answer === 'boolean' 
        ? (currentTask.answer ? 'Verdade' : 'Falso')
        : String(currentTask.answer);
      speakText(`Não foi dessa vez. A resposta correta é: ${correctAnswer}. Vamos continuar!`);
    }
  };

  const gameInfo = gameTypes[levelType] || gameTypes.sequences;

  if (currentExercises.length === 0) {
    return (
      <div className="exercise-layout">
        <div className="exercise-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
          <div style={{ textAlign: 'center' }}>
            <h2>Nenhum exercício disponível</h2>
            <button className="next-btn" onClick={onExit} style={{ marginTop: '20px' }}>
              Voltar
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentTask = currentExercises[currentIndex];

  const handleSelect = (option) => {
    if (status !== 'idle' && status !== 'try-again') return;
    
    setSelectedOption(option);
    setAttempts(prev => prev + 1);
    
    const isCorrect = String(option) === String(currentTask.answer) || 
                     (typeof option === 'boolean' && option === currentTask.answer);
    
    if (isCorrect) {
      setStatus('correct');
      setStars(prev => prev + 1);
      setShowSuccessEffect(true);
      setTimeout(() => setShowSuccessEffect(false), 1500);
      setTimeout(() => handleSpeakFeedback(true), 500);
    } else {
      if (attempts < 2) {
        setStatus('try-again');
        setTimeout(() => {
          setStatus('idle');
          setSelectedOption(null);
        }, 1000);
      } else {
        setStatus('incorrect');
        setLives(prev => Math.max(0, prev - 1));
        setTimeout(() => handleSpeakFeedback(false), 500);
      }
    }
  };

  const handleNext = () => {
    setStatus('idle');
    setSelectedOption(null);
    setAttempts(0);
    
    if (currentIndex < currentExercises.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onComplete(stars + (status === 'correct' ? 1 : 0), currentIndex);
    }
  };

  const handleExitWithProgress = () => {
    onExit(currentIndex, stars);
  };

  const renderItems = () => {
    if (currentTask.type === 'shapes' && currentTask.image) {
      if (Array.isArray(currentTask.image)) {
        return (
          <div className="pattern-display">
            {currentTask.image.map((item, i) => (
              <span key={i} className="pattern-item">{item}</span>
            ))}
          </div>
        );
      }
      return <span className="pattern-item large">{currentTask.image}</span>;
    }
    
    if (currentTask.items) {
      return (
        <div className="pattern-display">
          {currentTask.items.map((item, i) => (
            <span key={i} className="pattern-item">{item}</span>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderOptions = () => {
    return currentTask.options.map((option, idx) => {
      const optionLabel = typeof option === 'boolean' 
        ? (option ? 'Verdade' : 'Falso')
        : String(option);

      const isCorrectOption = String(option) === String(currentTask.answer);
      const isSelected = selectedOption === option;
      const isTryAgain = status === 'try-again' && isSelected && !isCorrectOption;

      return (
        <button 
          key={idx}
          className={`option-card modern-option
            ${isSelected && status === 'correct' ? 'option-correct bounce-in' : ''}
            ${isSelected && (status === 'incorrect' || isTryAgain) ? 'option-incorrect shake-anim' : ''}
            ${!isSelected && isCorrectOption && (status === 'incorrect' || isTryAgain) ? 'option-missing highlight-anim' : ''}
            ${isSelected && isTryAgain ? 'option-try-again' : ''}
            ${selectedOption !== null && !isSelected && status === 'try-again' ? 'option-disabled' : ''}
          `}
          onClick={() => handleSelect(option)}
          disabled={status === 'correct' || status === 'incorrect'}
          style={{ animationDelay: `${idx * 0.1}s` }}
        >
          <div className="option-indicator-dot"></div>
          <span className="option-text">{optionLabel}</span>
          {isTryAgain && <div className="attempt-tooltip">Só mais {3 - attempts}! 🚀</div>}
        </button>
      );
    });
  };

  return (
    <div className={`exercise-layout ${showSuccessEffect ? 'success-effect' : ''}`}>
      {showSuccessEffect && (
        <div className="success-overlay">
          <div className="success-particles">
            {precalculatedParticles.map((style, i) => (
              <div key={i} className="particle" style={style}>⭐</div>
            ))}
          </div>
        </div>
      )}
      
      <div className="exercise-header">
        <button className="exercise-close" onClick={handleExitWithProgress}>
          <X size={24} />
        </button>
        
        <div className="exercise-progress">
          {currentExercises.map((ex, idx) => (
            <div 
              key={ex.id} 
              className={`progress-dot ${idx < currentIndex ? 'completed' : idx === currentIndex ? 'current' : ''}`}
            />
          ))}
        </div>

        <div className="exercise-stats">
          <div className="stat-pill stat-energy">
            <Heart fill="#ec4899" size={20} />
            <span>{lives}</span>
          </div>
          <div className="stat-pill stat-stars">
            <Star fill="#ffc60a" size={20} />
            <span>{stars}</span>
          </div>
        </div>
      </div>

      <div className="exercise-content animate-fade-in">
        <div className="game-type-badge glow-anim" style={{ 
          backgroundColor: gameInfo.color + '15', 
          color: gameInfo.color,
          border: `1px solid ${gameInfo.color}30`
        }}>
          {gameInfo.title}
        </div>
        
        <div className="question-card glass-morphism">
          <h2 className="question-text">{currentTask.question}</h2>
          <div className="items-container">
            {renderItems()}
          </div>
        </div>

        <div className="options-grid">
          {renderOptions()}
        </div>
      </div>

      <div className={`feedback-footer ${status}`}>
        {status === 'correct' && (
          <div className="feedback-content correct-anim">
            <div className="feedback-message">
              <div className="icon-wrap bg-green"><CheckCircle2 size={32} /></div>
              <div className="text-wrap">
                <h3>Excelente!</h3>
                <p>Você acertou!</p>
              </div>
            </div>
            <button className="next-btn btn-green" onClick={handleNext}>
              Próxima <ArrowRight size={20} />
            </button>
          </div>
        )}
        
        {status === 'try-again' && (
          <div className="feedback-content try-again-anim">
            <div className="feedback-message">
              <div className="icon-wrap bg-yellow"><AlertCircle size={32} /></div>
              <div className="text-wrap">
                <h3>Quase!</h3>
                <p>Você tem mais {3 - attempts} tentativa{3 - attempts > 1 ? 's' : ''}!</p>
              </div>
            </div>
          </div>
        )}

        {status === 'incorrect' && (
          <div className="feedback-content incorrect-anim">
            <div className="feedback-message">
              <div className="icon-wrap bg-red"><AlertCircle size={32} /></div>
              <div className="text-wrap">
                <h3>Ops!</h3>
                <p>A resposta correta era: {String(currentTask.answer)}</p>
              </div>
            </div>
            <button className="next-btn btn-red" onClick={handleNext}>
              {lives > 0 ? 'Próxima' : 'Sair'} <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>

      <button 
        className={`floating-audio-btn ${isSpeaking ? 'speaking' : ''}`} 
        onClick={isSpeaking ? stopSpeaking : handleSpeakQuestion}
        title={isSpeaking ? 'Parar áudio' : 'Ouvir questão'}
      >
        <Volume2 size={32} />
      </button>
    </div>
  );
}