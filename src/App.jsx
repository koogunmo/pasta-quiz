import React, { useState } from 'react';
import { ChevronRight, RotateCcw } from 'lucide-react';

const quizData = {
  title: "Which Pasta Personality Are You?",
  description: "Answer these 10 questions and find out which pasta shape matches YOUR personality!",
  questions: [
    {
      id: 1,
      question: "How do friends describe you?",
      options: [
        { letter: "A", text: "The creative, quirky one", pasta: "bucatini" },
        { letter: "B", text: "The popular social butterfly", pasta: "fettuccine" },
        { letter: "C", text: "The paradoxical deep thinker", pasta: "gnocchi" },
        { letter: "D", text: "The adaptable, go-with-the-flow friend", pasta: "cavatelli" },
        { letter: "E", text: "The organized planner", pasta: "lasagna" },
        { letter: "F", text: "The reliable steady presence", pasta: "rigatoni" },
        { letter: "G", text: "The mysterious one with hidden depths", pasta: "ravioli" },
        { letter: "H", text: "The sophisticated trendsetter", pasta: "garganelli" },
        { letter: "I", text: "The empathetic listener", pasta: "orecchiette" },
        { letter: "J", text: "The elegant, composed one", pasta: "spaghetti" },
        { letter: "K", text: "The fun, energetic life of the party", pasta: "farfalle" }
      ]
    },
    {
      id: 2,
      question: "What's your ideal weekend?",
      options: [
        { letter: "A", text: "Trying something spontaneous and unexpected", pasta: "bucatini" },
        { letter: "B", text: "Being the center of attention at a big gathering", pasta: "fettuccine" },
        { letter: "C", text: "Exploring contradictory interests (quiet AND loud activities)", pasta: "gnocchi" },
        { letter: "D", text: "Mix of routine and surprise adventures", pasta: "cavatelli" },
        { letter: "E", text: "A carefully planned itinerary with one wild card", pasta: "lasagna" },
        { letter: "F", text: "Casual hangouts with close people", pasta: "rigatoni" },
        { letter: "G", text: "Something that looks simple but has hidden complexity", pasta: "ravioli" },
        { letter: "H", text: "Refined dining or upscale experiences", pasta: "garganelli" },
        { letter: "I", text: "Deep conversations with friends one-on-one", pasta: "orecchiette" },
        { letter: "J", text: "A polished, well-coordinated day", pasta: "spaghetti" },
        { letter: "K", text: "Wild parties and group activities", pasta: "farfalle" }
      ]
    },
    {
      id: 3,
      question: "What's your biggest strength?",
      options: [
        { letter: "A", text: "Uniqueness", pasta: "bucatini" },
        { letter: "B", text: "Charisma", pasta: "fettuccine" },
        { letter: "C", text: "Intellectual complexity", pasta: "gnocchi" },
        { letter: "D", text: "Versatility", pasta: "cavatelli" },
        { letter: "E", text: "Organization", pasta: "lasagna" },
        { letter: "F", text: "Dependability", pasta: "rigatoni" },
        { letter: "G", text: "Intrigue", pasta: "ravioli" },
        { letter: "H", text: "Taste and refinement", pasta: "garganelli" },
        { letter: "I", text: "Understanding others", pasta: "orecchiette" },
        { letter: "J", text: "Elegance", pasta: "spaghetti" },
        { letter: "K", text: "Energy and enthusiasm", pasta: "farfalle" }
      ]
    },
    {
      id: 4,
      question: "What's your weakness?",
      options: [
        { letter: "A", text: "Sometimes nobody gets why you do things", pasta: "bucatini" },
        { letter: "B", text: "The admiration can go to your head", pasta: "fettuccine" },
        { letter: "C", text: "You confuse people with your contradictions", pasta: "gnocchi" },
        { letter: "D", text: "You might need a break to refresh", pasta: "cavatelli" },
        { letter: "E", text: "You struggle with spontaneity", pasta: "lasagna" },
        { letter: "F", text: "You can get overcooked if taken for granted", pasta: "rigatoni" },
        { letter: "G", text: "You don't always reveal everything upfront", pasta: "ravioli" },
        { letter: "H", text: "You might seem pretentious", pasta: "garganelli" },
        { letter: "I", text: "You can get lost listening to everyone else", pasta: "orecchiette" },
        { letter: "J", text: "You can sometimes break under pressure", pasta: "spaghetti" },
        { letter: "K", text: "You might be too much for some people", pasta: "farfalle" }
      ]
    },
    {
      id: 5,
      question: "Your ideal partner is...",
      options: [
        { letter: "A", text: "Someone who appreciates your quirks", pasta: "bucatini" },
        { letter: "B", text: "Someone who admires your confidence", pasta: "fettuccine" },
        { letter: "C", text: "Someone who accepts all your dimensions", pasta: "gnocchi" },
        { letter: "D", text: "Someone flexible and understanding", pasta: "cavatelli" },
        { letter: "E", text: "Someone who loves spontaneity as much as plans", pasta: "lasagna" },
        { letter: "F", text: "Someone low-key and genuine", pasta: "rigatoni" },
        { letter: "G", text: "Someone who looks deeper", pasta: "ravioli" },
        { letter: "H", text: "Someone who appreciates finer things", pasta: "garganelli" },
        { letter: "I", text: "Someone who values your opinion", pasta: "orecchiette" },
        { letter: "J", text: "Someone who loves refinement", pasta: "spaghetti" },
        { letter: "K", text: "Someone who matches your vibe", pasta: "farfalle" }
      ]
    },
    {
      id: 6,
      question: "How do you handle stress?",
      options: [
        { letter: "A", text: "Do something unusual", pasta: "bucatini" },
        { letter: "B", text: "Surround yourself with people", pasta: "fettuccine" },
        { letter: "C", text: "Sit with the contradiction", pasta: "gnocchi" },
        { letter: "D", text: "Take a break and come back fresh", pasta: "cavatelli" },
        { letter: "E", text: "Follow your system", pasta: "lasagna" },
        { letter: "F", text: "Keep it simple", pasta: "rigatoni" },
        { letter: "G", text: "Keep it internal", pasta: "ravioli" },
        { letter: "H", text: "Treat yourself nicely", pasta: "garganelli" },
        { letter: "I", text: "Talk it through", pasta: "orecchiette" },
        { letter: "J", text: "Maintain composure", pasta: "spaghetti" },
        { letter: "K", text: "Channel it into activity", pasta: "farfalle" }
      ]
    },
    {
      id: 7,
      question: "What matters most to you?",
      options: [
        { letter: "A", text: "Being true to yourself", pasta: "bucatini" },
        { letter: "B", text: "Being liked", pasta: "fettuccine" },
        { letter: "C", text: "Understanding complexity", pasta: "gnocchi" },
        { letter: "D", text: "Flexibility", pasta: "cavatelli" },
        { letter: "E", text: "Having a plan", pasta: "lasagna" },
        { letter: "F", text: "Loyalty", pasta: "rigatoni" },
        { letter: "G", text: "Depth", pasta: "ravioli" },
        { letter: "H", text: "Quality", pasta: "garganelli" },
        { letter: "I", text: "Connection", pasta: "orecchiette" },
        { letter: "J", text: "Grace", pasta: "spaghetti" },
        { letter: "K", text: "Living fully", pasta: "farfalle" }
      ]
    },
    {
      id: 8,
      question: "You're at a dinner party. What do you do?",
      options: [
        { letter: "A", text: "Say something unexpected", pasta: "bucatini" },
        { letter: "B", text: "Become the center of conversation", pasta: "fettuccine" },
        { letter: "C", text: "Have a fascinating debate", pasta: "gnocchi" },
        { letter: "D", text: "Adapt to the group energy", pasta: "cavatelli" },
        { letter: "E", text: "Help organize everything", pasta: "lasagna" },
        { letter: "F", text: "Chat with a few people comfortably", pasta: "rigatoni" },
        { letter: "G", text: "Observe and intrigue others", pasta: "ravioli" },
        { letter: "H", text: "Discuss refined topics", pasta: "garganelli" },
        { letter: "I", text: "Ask questions and listen", pasta: "orecchiette" },
        { letter: "J", text: "Remain poised and graceful", pasta: "spaghetti" },
        { letter: "K", text: "Keep the energy high", pasta: "farfalle" }
      ]
    },
    {
      id: 9,
      question: "What's your style?",
      options: [
        { letter: "A", text: "Eclectic and surprising", pasta: "bucatini" },
        { letter: "B", text: "Bold and confident", pasta: "fettuccine" },
        { letter: "C", text: "Contradictory (preppy one day, artsy the next)", pasta: "gnocchi" },
        { letter: "D", text: "Casual but put-together", pasta: "cavatelli" },
        { letter: "E", text: "Polished and coordinated", pasta: "lasagna" },
        { letter: "F", text: "Classic and reliable", pasta: "rigatoni" },
        { letter: "G", text: "Mysterious and layered", pasta: "ravioli" },
        { letter: "H", text: "Refined and trendy", pasta: "garganelli" },
        { letter: "I", text: "Approachable and warm", pasta: "orecchiette" },
        { letter: "J", text: "Elegant and composed", pasta: "spaghetti" },
        { letter: "K", text: "Fun and eye-catching", pasta: "farfalle" }
      ]
    },
    {
      id: 10,
      question: "Your life philosophy is...",
      options: [
        { letter: "A", text: "Life is too short to be boring", pasta: "bucatini" },
        { letter: "B", text: "The more people around, the better", pasta: "fettuccine" },
        { letter: "C", text: "Everything exists in shades of gray", pasta: "gnocchi" },
        { letter: "D", text: "Go with the flow", pasta: "cavatelli" },
        { letter: "E", text: "Plan ahead but stay open", pasta: "lasagna" },
        { letter: "F", text: "Show up, be reliable, repeat", pasta: "rigatoni" },
        { letter: "G", text: "First impressions aren't everything", pasta: "ravioli" },
        { letter: "H", text: "Surround yourself with beauty", pasta: "garganelli" },
        { letter: "I", text: "Everyone has a story worth hearing", pasta: "orecchiette" },
        { letter: "J", text: "Grace matters", pasta: "spaghetti" },
        { letter: "K", text: "Make every moment count", pasta: "farfalle" }
      ]
    }
  ],
  results: {
    bucatini: {
      name: "Bucatini",
      emoji: "🍝",
      description: "Whimsical and wonderfully unique",
      fullDescription: "You're a bit whimsical, because nobody really knows why you have that space inside of you or what it's for; but when given the right pairing, you'll show them exactly why you are the way you are."
    },
    fettuccine: {
      name: "Fettuccine",
      emoji: "🍝",
      description: "Popular and carrying the weight of admiration",
      fullDescription: "You're incredibly popular, and you have the weight to back it up. You're best enjoyed when paired with something smooth. Yet, although you're a people's favourite, the admiration can sometimes get to your head."
    },
    gnocchi: {
      name: "Gnocchi",
      emoji: "🥟",
      description: "Complex and beautifully contradictory",
      fullDescription: "You're a dichotomist and often hold two concepts true at the same time. You lean towards existentialism because you're not always sure of who you are. But others see it — your combined energies are what make you so beautiful. You can be a bit of a love-hate character, but those who love you, adore you and never stop coming back for more."
    },
    cavatelli: {
      name: "Cavatelli",
      emoji: "🍝",
      description: "Pleasantly unpredictable with fresh energy",
      fullDescription: "For you, the beauty of life lies in the irregular parts and rough edges. You don't like to stick to just one form and enjoy a bit of variety. That said, despite being good at going with the flow, if you've been out and about too long, you're much better when you're feeling fresh."
    },
    lasagna: {
      name: "Lasagna",
      emoji: "🍝",
      description: "Layered, methodical, and secretly adventurous",
      fullDescription: "You're layered and methodical. Deep down, you're a traditionalist and like to stick to your own highly organised schedule, but secretly you love people to surprise you with new and inventive experiences."
    },
    rigatoni: {
      name: "Rigatoni",
      emoji: "🍝",
      description: "Reliable, dependable, and genuinely good at what you do",
      fullDescription: "You're a regular favourite to have around: reliable, dependable, able to get on with most. You're good at scooping up the messy bits, but you can easily get overcooked if you spend too much time with those who don't know you well enough."
    },
    ravioli: {
      name: "Ravioli",
      emoji: "🥟",
      description: "Sophisticated with hidden depths beneath the surface",
      fullDescription: "Appearances are everything. You're a fan of things being tidied off nicely and neatly. From the outside, you don't always give a lot away, but underneath, there's a hidden depth — and sometimes, a surprise involved too."
    },
    garganelli: {
      name: "Garganelli",
      emoji: "🍝",
      description: "Refined, elegant, and a touch of flair",
      fullDescription: "Oh you like the finer things in life. You're a blend of old world and new traditions, and like to be combined with decadent pairings. People might be put off by your flair, but actually you're a lot more simple than what meets the eye."
    },
    orecchiette: {
      name: "Orecchiette",
      emoji: "🍝",
      description: "A great listener who keeps things beautifully simple",
      fullDescription: "You're a great listener, and you're versatile, but you prefer things to be kept simple when you're around."
    },
    spaghetti: {
      name: "Spaghetti",
      emoji: "🍝",
      description: "Glamorous and elegant with occasional struggles",
      fullDescription: "You're the height of classic glamour. You hate to be broken. You often look chic and refined, but you can sometimes struggle to hold everything together."
    },
    farfalle: {
      name: "Farfalle",
      emoji: "🦋",
      description: "Extroverted, exciting, and always the life of the party",
      fullDescription: "You're extroverted; the life and soul of the party. Sometimes your shape brings all the excitement to the table, and other times people need something a little softer. But, you're always a big hit with the kids too."
    }
  }
};

export default function PastaQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);

  // Shuffle array function
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Shuffle questions and options when quiz starts
  React.useEffect(() => {
    if (isStarted && shuffledQuestions.length === 0) {
      const questionsWithShuffledOptions = quizData.questions.map(q => ({
        ...q,
        options: shuffleArray(q.options)
      }));
      setShuffledQuestions(shuffleArray(questionsWithShuffledOptions));
    }
  }, [isStarted]);

  const handleAnswer = (pasta) => {
    const newAnswers = { ...answers, [currentQuestion]: pasta };
    setAnswers(newAnswers);

    if (currentQuestion < shuffledQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 300);
    } else {
      setTimeout(() => {
        setShowResults(true);
      }, 300);
    }
  };

  const calculateResult = () => {
    const counts = {};
    Object.values(answers).forEach(pasta => {
      counts[pasta] = (counts[pasta] || 0) + 1;
    });
    
    const maxCount = Math.max(...Object.values(counts));
    const winners = Object.keys(counts).filter(pasta => counts[pasta] === maxCount);
    return winners[0];
  };

  const restart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setIsStarted(false);
    setShuffledQuestions([]);
  };

  if (!isStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center">
          <div className="text-7xl mb-6">🍝</div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {quizData.title}
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            {quizData.description}
          </p>
          <button
            onClick={() => setIsStarted(true)}
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-10 py-4 rounded-full text-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (showResults) {
    const resultPasta = calculateResult();
    const result = quizData.results[resultPasta];

    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center animate-[fadeIn_0.6s_ease-in]">
          <div className="text-8xl mb-6">{result.emoji}</div>
          <h2 className="text-5xl font-bold text-gray-800 mb-3">
            You're {result.name}!
          </h2>
          <p className="text-xl text-orange-600 font-semibold mb-6">
            {result.description}
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            {result.fullDescription}
          </p>
          <button
            onClick={restart}
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200 inline-flex items-center gap-2"
          >
            <RotateCcw size={20} />
            Take Quiz Again
          </button>
        </div>
      </div>
    );
  }

  if (shuffledQuestions.length === 0) {
    return null;
  }

  const question = shuffledQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / shuffledQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 flex items-center justify-center p-4">
      <div className="max-w-3xl w-full">
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Question {currentQuestion + 1} of {shuffledQuestions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
            {question.question}
          </h2>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option.pasta)}
                className="w-full text-left p-4 rounded-2xl border-2 border-gray-200 hover:border-orange-400 hover:bg-orange-50 transition-all duration-200 hover:scale-[1.02] hover:shadow-md group"
              >
                <span className="text-gray-700 font-medium">
                  {option.text}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
