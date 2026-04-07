import { useState, useEffect, useRef } from 'react';
import { X, Star, Heart, CheckCircle2, AlertCircle, ArrowRight, Volume2, Image } from 'lucide-react';
import './App.css';
import { exercises } from './gameData.js';

const precalculatedParticles = [...Array(20)].map(() => ({
  '--delay': `${Math.random() * 0.5}s`,
  '--x': `${Math.random() * 100 - 50}%`,
  '--y': `${Math.random() * 100 - 50}%`,
  '--rotation': `${Math.random() * 360}deg`
}));

export default function ImageExercise({ onComplete, onExit, levelType, subgroup, exercise: singleExercise, startIndex = 0 }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [selectedOption, setSelectedOption] = useState(null);
  const [status, setStatus] = useState('idle');
  const [stars, setStars] = useState(0);
  const [lives, setLives] = useState(3);
  const [attempts, setAttempts] = useState(0);
  const [showSuccessEffect, setShowSuccessEffect] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const synthRef = useRef(null);

  const gameInfo = {
    imageLogic: {
      title: 'Complete a Imagem',
      color: '#f43f5e',
      desc: 'Complete a sequência com a imagem correta!'
    },
    oddOneImage: {
      title: 'Qual Não Pertence',
      color: '#8b5cf6',
      desc: 'Identifique o objeto diferente com imagens!'
    },
    visualPattern: {
      title: 'Padrão Visual',
      color: '#10b981',
      desc: 'Descubra o padrão visual e continue a sequência!'
    }
  };

  const getExercises = () => {
    if (singleExercise) {
      return [singleExercise];
    }
    
    if (levelType === 'imageLogic' && subgroup && exercises.imageLogic?.[subgroup]) {
      return exercises.imageLogic[subgroup];
    }
    
    if (levelType === 'oddOneImage' && subgroup && exercises.oddOneImage?.[subgroup]) {
      return exercises.oddOneImage[subgroup];
    }
    
    if (levelType === 'visualPattern' && subgroup && exercises.visualPattern?.[subgroup]) {
      return exercises.visualPattern[subgroup];
    }
    
    if (levelType === 'imageLogic') {
      const allExercises = [];
      Object.values(exercises.imageLogic || {}).forEach(category => {
        allExercises.push(...category);
      });
      return allExercises;
    }
    
    if (levelType === 'oddOneImage') {
      const allExercises = [];
      Object.values(exercises.oddOneImage || {}).forEach(category => {
        allExercises.push(...category);
      });
      return allExercises;
    }
    
    if (levelType === 'visualPattern') {
      const allExercises = [];
      Object.values(exercises.visualPattern || {}).forEach(category => {
        allExercises.push(...category);
      });
      return allExercises;
    }
    
    return [];
  };

  const currentExercises = getExercises();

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
    
    if (task.type === 'complete-image') {
      textToSpeak = `${task.question} Observe as imagens e escolha a resposta correta!`;
    } else if (task.type === 'odd-one-image') {
      textToSpeak = `${task.question} Olhe bem para as imagens e descubra qual não pertence!`;
    } else if (task.type === 'pattern-image') {
      textToSpeak = `${task.question} Observe o padrão e escolha o que vem depois!`;
    } else {
      textToSpeak = `${task.question}`;
    }
    
    speakText(textToSpeak);
  };

  const handleSpeakFeedback = (correct) => {
    if (correct) {
      speakText('Muito bem! Você acertou! Vamos para a próxima!');
    } else {
      speakText(`Não foi dessa vez. Vamos continuar!`);
    }
  };

  const info = gameInfo[levelType] || gameInfo.imageLogic;

  if (currentExercises.length === 0) {
    return (
      <div className="exercise-layout">
        <div className="exercise-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
          <div style={{ textAlign: 'center' }}>
            <h2>Nenhum exercício disponível</h2>
            <p style={{ marginBottom: '20px', color: '#666' }}>
              As imagens ainda estão sendo preparadas. Volte em breve!
            </p>
            <button className="next-btn" onClick={onExit}>
              Voltar
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentTask = currentExercises[currentIndex];

  const handleSelect = (optionId) => {
    if (status !== 'idle' && status !== 'try-again') return;
    
    setSelectedOption(optionId);
    setAttempts(prev => prev + 1);
    
    const isCorrect = optionId === currentTask.answer;
    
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

  const renderImage = (svgContent, label, isOutline = false) => {
    if (!svgContent) {
      return (
        <div className="image-placeholder">
          <span>?</span>
        </div>
      );
    }

    const outlineClass = isOutline ? 'outline-image' : '';
    
    return (
      <div 
        className={`exercise-svg ${outlineClass}`}
        dangerouslySetInnerHTML={{ __html: svgContent }}
      />
    );
  };

  const renderSequenceItems = () => {
    if (!currentTask.items) return null;
    
    return (
      <div className="pattern-display image-pattern">
        {currentTask.items.map((item, i) => (
          <div key={i} className="pattern-item-image">
            {item.svg ? (
              renderImage(item.svg, item.label, item.style === 'outline')
            ) : (
              <div className="image-placeholder question-mark">
                <span>?</span>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderOptions = () => {
    if (!currentTask.options) return null;
    
    return (
      <div className="options-grid image-options-grid">
        {currentTask.options.map((option, idx) => {
          const isCorrectOption = option.id === currentTask.answer;
          const isSelected = selectedOption === option.id;
          const isTryAgain = status === 'try-again' && isSelected && !isCorrectOption;

          return (
            <button 
              key={idx}
              className={`option-card option-image-card
                ${isSelected && status === 'correct' ? 'option-correct' : ''}
                ${isSelected && (status === 'incorrect' || isTryAgain) ? 'option-incorrect' : ''}
                ${!isSelected && isCorrectOption && (status === 'incorrect' || isTryAgain) ? 'option-missing' : ''}
                ${isSelected && isTryAgain ? 'option-try-again' : ''}
                ${selectedOption !== null && !isSelected && status === 'try-again' ? 'option-disabled' : ''}
              `}
              onClick={() => handleSelect(option.id)}
              disabled={status === 'correct' || status === 'incorrect'}
            >
              <div className="option-image-wrapper">
                {renderImage(option.svg, option.label)}
              </div>
              {option.label && (
                <span className="option-text">{option.label}</span>
              )}
              {isTryAgain && <span className="attempt-count">{3 - attempts} tentativas</span>}
            </button>
          );
        })}
      </div>
    );
  };

  const renderOddOneItems = () => {
    if (!currentTask.items) return null;
    
    return (
      <div className="odd-one-display image-pattern">
        {currentTask.items.map((item, i) => (
          <div key={i} className="odd-one-item-image">
            {renderImage(item.svg, item.label, item.style === 'outline')}
          </div>
        ))}
      </div>
    );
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

      <div className="exercise-content">
        <div className="game-type-badge" style={{ backgroundColor: info.color + '20', color: info.color }}>
          <Image size={16} style={{ marginRight: '6px' }} />
          {info.title}
        </div>
        
        <div className="question-card">
          <h2 className="question-text">{currentTask.question}</h2>
          
          {currentTask.type === 'odd-one-image' ? (
            renderOddOneItems()
          ) : (
            renderSequenceItems()
          )}
        </div>

        {renderOptions()}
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
                <p>Vamos tentar a próxima!</p>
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