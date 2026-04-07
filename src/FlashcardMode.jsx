import { useState, useEffect, useRef } from 'react';
import { X, Star, Heart, CheckCircle2, RefreshCcw, Volume2, ChevronLeft, ChevronRight, Lightbulb } from 'lucide-react';
import './App.css';
import { exercises, gameTypes } from './gameData.js';

const precalculatedParticles = [...Array(20)].map(() => ({
  '--delay': `${Math.random() * 0.5}s`,
  '--x': `${Math.random() * 100 - 50}%`,
  '--y': `${Math.random() * 100 - 50}%`,
  '--rotation': `${Math.random() * 360}deg`
}));

export default function FlashcardMode({ onComplete, onExit, levelType, subgroup, exercise: singleExercise, startIndex = 0 }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);
  const [showSuccessEffect, setShowSuccessEffect] = useState(false);
  const [stars, setStars] = useState(0);
  const [lives, setLives] = useState(3);
  const [showHint, setShowHint] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const synthRef = useRef(null);

  let currentExercises = [];
  if (singleExercise) {
    currentExercises = [singleExercise];
  } else if (subgroup && exercises[levelType]?.[subgroup]) {
    currentExercises = exercises[levelType][subgroup];
  }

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

  const handleSpeakCard = () => {
    const card = currentTask;
    if (!isFlipped) {
      speakText(`Você tem um cartão. Olhe a imagem e pense qual é a resposta. Clique para virar.`);
    } else {
      speakText(`A resposta é: ${card.back}. ${card.hint ? `Dica: ${card.hint}` : ''}`);
    }
  };

  const gameInfo = gameTypes[levelType] || gameTypes.flashcards;

  if (currentExercises.length === 0) {
    return (
      <div className="exercise-layout">
        <div className="exercise-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
          <div style={{ textAlign: 'center' }}>
            <h2>Nenhum flashcard disponível</h2>
            <button className="next-btn" onClick={onExit} style={{ marginTop: '20px' }}>
              Voltar
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentTask = currentExercises[currentIndex];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleKnow = () => {
    setIsCorrect(true);
    setStars(prev => prev + 1);
    setShowSuccessEffect(true);
    setTimeout(() => setShowSuccessEffect(false), 1500);
    speakText('Muito bem! Você sabia! Vamos para o próximo!');
    setTimeout(() => handleNext(), 1500);
  };

  const handleDontKnow = () => {
    setIsCorrect(false);
    setLives(prev => Math.max(0, prev - 1));
    speakText('Não foi dessa vez. Vamos aprender! A resposta é: ' + currentTask.back);
    setTimeout(() => handleNext(), 2000);
  };

  const handleNext = () => {
    setIsFlipped(false);
    setIsCorrect(null);
    setShowHint(false);
    
    if (currentIndex < currentExercises.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onComplete(stars + (isCorrect === true ? 1 : 0));
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setIsCorrect(null);
      setShowHint(false);
      setCurrentIndex(prev => prev - 1);
    }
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
        <button className="exercise-close" onClick={onExit}>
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

      <div className="exercise-content">
        <div className="game-type-badge" style={{ backgroundColor: gameInfo.color + '20', color: gameInfo.color }}>
          {gameInfo.title}
        </div>
        
        <div className="flashcard-container">
          <div 
            className={`flashcard ${isFlipped ? 'flipped' : ''}`}
            onClick={handleFlip}
          >
            <div className="flashcard-front">
              <span className="flashcard-emoji">{currentTask.front}</span>
              <span className="flashcard-hint-text">Clique para ver a resposta</span>
            </div>
            <div className="flashcard-back">
              <span className="flashcard-answer">{currentTask.back}</span>
              {currentTask.hint && (
                <button 
                  className="hint-btn"
                  onClick={(e) => { e.stopPropagation(); setShowHint(!showHint); }}
                >
                  <Lightbulb size={16} /> {showHint ? 'Ocultar' : 'Ver'} dica
                </button>
              )}
              {showHint && currentTask.hint && (
                <span className="hint-text">{currentTask.hint}</span>
              )}
            </div>
          </div>
        </div>

        <div className="flashcard-controls">
          <button 
            className="nav-btn"
            onClick={handlePrev}
            disabled={currentIndex === 0}
          >
            <ChevronLeft size={24} />
          </button>
          
          <div className="know-buttons">
            <button className="dont-know-btn" onClick={handleDontKnow}>
              <X size={20} />
              Ainda não sei
            </button>
            <button className="know-btn" onClick={handleKnow}>
              <CheckCircle2 size={20} />
              Eu sei!
            </button>
          </div>
          
          <button 
            className="nav-btn"
            onClick={handleNext}
            disabled={currentIndex === currentExercises.length - 1}
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="flashcard-progress-text">
          {currentIndex + 1} de {currentExercises.length}
        </div>
      </div>

      <button 
        className={`floating-audio-btn ${isSpeaking ? 'speaking' : ''}`} 
        onClick={handleSpeakCard}
        title={isSpeaking ? 'Parar áudio' : 'Ouvir cartão'}
      >
        <Volume2 size={32} />
      </button>
    </div>
  );
}