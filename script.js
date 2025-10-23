$(document).ready(function() {
    // Quiz Data
    const quizData = {
        general: {
            easy: [
                {
                    question: "What is the capital of France?",
                    answers: ["London", "Berlin", "Paris", "Madrid"],
                    correct: 2
                },
                {
                    question: "How many continents are there?",
                    answers: ["5", "6", "7", "8"],
                    correct: 2
                },
                {
                    question: "What is 2 + 2?",
                    answers: ["3", "4", "5", "6"],
                    correct: 1
                },
                {
                    question: "Which planet is known as the Red Planet?",
                    answers: ["Venus", "Mars", "Jupiter", "Saturn"],
                    correct: 1
                },
                {
                    question: "What is the largest ocean on Earth?",
                    answers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                    correct: 3
                },
                {
                    question: "How many days are in a leap year?",
                    answers: ["364", "365", "366", "367"],
                    correct: 2
                },
                {
                    question: "What is the smallest prime number?",
                    answers: ["0", "1", "2", "3"],
                    correct: 2
                },
                {
                    question: "Which animal is known as the 'King of the Jungle'?",
                    answers: ["Tiger", "Lion", "Elephant", "Bear"],
                    correct: 1
                },
                {
                    question: "How many colors are in a rainbow?",
                    answers: ["5", "6", "7", "8"],
                    correct: 2
                },
                {
                    question: "What is the freezing point of water in Celsius?",
                    answers: ["-5°C", "0°C", "5°C", "10°C"],
                    correct: 1
                }
            ],
            medium: [
                {
                    question: "Who painted the Mona Lisa?",
                    answers: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                    correct: 2
                },
                {
                    question: "What is the chemical symbol for gold?",
                    answers: ["Go", "Gd", "Au", "Ag"],
                    correct: 2
                },
                {
                    question: "In which year did World War II end?",
                    answers: ["1943", "1944", "1945", "1946"],
                    correct: 2
                },
                {
                    question: "What is the largest mammal in the world?",
                    answers: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
                    correct: 1
                },
                {
                    question: "How many teeth does an adult human have?",
                    answers: ["28", "30", "32", "34"],
                    correct: 2
                },
                {
                    question: "Which country is known as the Land of the Rising Sun?",
                    answers: ["China", "Japan", "Thailand", "South Korea"],
                    correct: 1
                },
                {
                    question: "What is the speed of light?",
                    answers: ["299,792 km/s", "300,000 km/s", "250,000 km/s", "350,000 km/s"],
                    correct: 0
                },
                {
                    question: "Who wrote 'Romeo and Juliet'?",
                    answers: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
                    correct: 1
                },
                {
                    question: "What is the hardest natural substance on Earth?",
                    answers: ["Gold", "Iron", "Diamond", "Platinum"],
                    correct: 2
                },
                {
                    question: "How many bones are in the human body?",
                    answers: ["196", "206", "216", "226"],
                    correct: 1
                }
            ],
            hard: [
                {
                    question: "What is the smallest country in the world?",
                    answers: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
                    correct: 1
                },
                {
                    question: "Who invented the telephone?",
                    answers: ["Thomas Edison", "Nikola Tesla", "Alexander Graham Bell", "Guglielmo Marconi"],
                    correct: 2
                },
                {
                    question: "What is the pH of pure water?",
                    answers: ["6", "7", "8", "9"],
                    correct: 1
                },
                {
                    question: "Which element has the atomic number 1?",
                    answers: ["Helium", "Hydrogen", "Oxygen", "Carbon"],
                    correct: 1
                },
                {
                    question: "In which year was the first iPhone released?",
                    answers: ["2005", "2006", "2007", "2008"],
                    correct: 2
                },
                {
                    question: "What is the longest river in the world?",
                    answers: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
                    correct: 1
                },
                {
                    question: "Who developed the theory of relativity?",
                    answers: ["Isaac Newton", "Albert Einstein", "Stephen Hawking", "Niels Bohr"],
                    correct: 1
                },
                {
                    question: "What is the most abundant gas in Earth's atmosphere?",
                    answers: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
                    correct: 2
                },
                {
                    question: "How many strings does a violin have?",
                    answers: ["3", "4", "5", "6"],
                    correct: 1
                },
                {
                    question: "What is the capital of Australia?",
                    answers: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
                    correct: 2
                }
            ]
        },
        science: {
            easy: [
                {
                    question: "What is the center of an atom called?",
                    answers: ["Electron", "Proton", "Nucleus", "Neutron"],
                    correct: 2
                },
                {
                    question: "What gas do plants absorb from the atmosphere?",
                    answers: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
                    correct: 2
                },
                {
                    question: "What is the boiling point of water?",
                    answers: ["90°C", "95°C", "100°C", "105°C"],
                    correct: 2
                },
                {
                    question: "How many planets are in our solar system?",
                    answers: ["7", "8", "9", "10"],
                    correct: 1
                },
                {
                    question: "What force keeps us on the ground?",
                    answers: ["Magnetism", "Gravity", "Friction", "Inertia"],
                    correct: 1
                },
                {
                    question: "What is the chemical formula for water?",
                    answers: ["H2O", "CO2", "O2", "H2O2"],
                    correct: 0
                },
                {
                    question: "Which organ pumps blood through the body?",
                    answers: ["Brain", "Lungs", "Heart", "Liver"],
                    correct: 2
                },
                {
                    question: "What is the study of living things called?",
                    answers: ["Geology", "Biology", "Chemistry", "Physics"],
                    correct: 1
                },
                {
                    question: "What type of energy does the sun provide?",
                    answers: ["Nuclear", "Chemical", "Solar", "Electrical"],
                    correct: 2
                },
                {
                    question: "What is the largest planet in our solar system?",
                    answers: ["Saturn", "Jupiter", "Uranus", "Neptune"],
                    correct: 1
                }
            ],
            medium: [
                {
                    question: "What is the powerhouse of the cell?",
                    answers: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"],
                    correct: 2
                },
                {
                    question: "What is the chemical symbol for sodium?",
                    answers: ["So", "Sd", "Na", "S"],
                    correct: 2
                },
                {
                    question: "How many chromosomes do humans have?",
                    answers: ["23", "46", "48", "92"],
                    correct: 1
                },
                {
                    question: "What is the speed of sound in air at sea level?",
                    answers: ["343 m/s", "300 m/s", "400 m/s", "500 m/s"],
                    correct: 0
                },
                {
                    question: "What type of bond involves sharing of electrons?",
                    answers: ["Ionic", "Covalent", "Metallic", "Hydrogen"],
                    correct: 1
                },
                {
                    question: "What is the nearest star to Earth?",
                    answers: ["Alpha Centauri", "Proxima Centauri", "The Sun", "Sirius"],
                    correct: 2
                },
                {
                    question: "What is the study of earthquakes called?",
                    answers: ["Meteorology", "Geology", "Seismology", "Volcanology"],
                    correct: 2
                },
                {
                    question: "How many chambers does a human heart have?",
                    answers: ["2", "3", "4", "5"],
                    correct: 2
                },
                {
                    question: "What is the smallest unit of life?",
                    answers: ["Atom", "Molecule", "Cell", "Organ"],
                    correct: 2
                },
                {
                    question: "What particle has a negative charge?",
                    answers: ["Proton", "Neutron", "Electron", "Photon"],
                    correct: 2
                }
            ],
            hard: [
                {
                    question: "What is Avogadro's number?",
                    answers: ["6.022 × 10²³", "3.14 × 10²³", "1.602 × 10⁻¹⁹", "9.81 × 10⁸"],
                    correct: 0
                },
                {
                    question: "What is the Heisenberg Uncertainty Principle about?",
                    answers: ["Energy conservation", "Position and momentum", "Time dilation", "Quantum entanglement"],
                    correct: 1
                },
                {
                    question: "What is the most electronegative element?",
                    answers: ["Oxygen", "Nitrogen", "Fluorine", "Chlorine"],
                    correct: 2
                },
                {
                    question: "What is the half-life of Carbon-14?",
                    answers: ["5,730 years", "10,000 years", "1,000 years", "50,000 years"],
                    correct: 0
                },
                {
                    question: "What is the Planck constant?",
                    answers: ["6.626 × 10⁻³⁴ J·s", "3.14 × 10⁻³⁴ J·s", "9.81 × 10⁻³⁴ J·s", "1.38 × 10⁻²³ J/K"],
                    correct: 0
                },
                {
                    question: "What process do plants use to convert light into energy?",
                    answers: ["Cellular respiration", "Fermentation", "Photosynthesis", "Transpiration"],
                    correct: 2
                },
                {
                    question: "What is the strongest type of intermolecular force?",
                    answers: ["Van der Waals", "Dipole-dipole", "Hydrogen bonding", "London dispersion"],
                    correct: 2
                },
                {
                    question: "What is the second law of thermodynamics about?",
                    answers: ["Energy conservation", "Entropy", "Temperature", "Pressure"],
                    correct: 1
                },
                {
                    question: "What is the mass of an electron in kg?",
                    answers: ["9.109 × 10⁻³¹", "1.673 × 10⁻²⁷", "6.022 × 10²³", "3.14 × 10⁻³¹"],
                    correct: 0
                },
                {
                    question: "What is the primary structure of a protein?",
                    answers: ["3D shape", "Amino acid sequence", "Alpha helix", "Beta sheet"],
                    correct: 1
                }
            ]
        },
        history: {
            easy: [
                {
                    question: "Who was the first President of the United States?",
                    answers: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"],
                    correct: 1
                },
                {
                    question: "In which year did Christopher Columbus discover America?",
                    answers: ["1492", "1500", "1450", "1520"],
                    correct: 0
                },
                {
                    question: "What ancient wonder was located in Egypt?",
                    answers: ["Hanging Gardens", "Colossus of Rhodes", "Pyramids of Giza", "Lighthouse of Alexandria"],
                    correct: 2
                },
                {
                    question: "Who was the famous nurse during the Crimean War?",
                    answers: ["Florence Nightingale", "Clara Barton", "Mary Seacole", "Dorothea Dix"],
                    correct: 0
                },
                {
                    question: "Which empire was ruled by Julius Caesar?",
                    answers: ["Greek Empire", "Roman Empire", "Persian Empire", "Ottoman Empire"],
                    correct: 1
                },
                {
                    question: "What year did the Titanic sink?",
                    answers: ["1910", "1911", "1912", "1913"],
                    correct: 2
                },
                {
                    question: "Who invented the printing press?",
                    answers: ["Johann Gutenberg", "Benjamin Franklin", "Thomas Edison", "Leonardo da Vinci"],
                    correct: 0
                },
                {
                    question: "Which ancient civilization built Machu Picchu?",
                    answers: ["Aztec", "Inca", "Maya", "Olmec"],
                    correct: 1
                },
                {
                    question: "What was the name of the first atomic bomb test?",
                    answers: ["Little Boy", "Fat Man", "Trinity", "Manhattan"],
                    correct: 2
                },
                {
                    question: "Who was the first man on the moon?",
                    answers: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"],
                    correct: 1
                }
            ],
            medium: [
                {
                    question: "What year did the Berlin Wall fall?",
                    answers: ["1987", "1988", "1989", "1990"],
                    correct: 2
                },
                {
                    question: "Who wrote the Declaration of Independence?",
                    answers: ["Benjamin Franklin", "John Adams", "Thomas Jefferson", "George Washington"],
                    correct: 2
                },
                {
                    question: "What was the name of the ship that brought Pilgrims to America?",
                    answers: ["Santa Maria", "Mayflower", "Victoria", "Golden Hind"],
                    correct: 1
                },
                {
                    question: "Who was the British Prime Minister during most of WWII?",
                    answers: ["Neville Chamberlain", "Winston Churchill", "Clement Attlee", "Anthony Eden"],
                    correct: 1
                },
                {
                    question: "What year did India gain independence?",
                    answers: ["1945", "1946", "1947", "1948"],
                    correct: 2
                },
                {
                    question: "Who was the first female Prime Minister of the UK?",
                    answers: ["Margaret Thatcher", "Theresa May", "Indira Gandhi", "Angela Merkel"],
                    correct: 0
                },
                {
                    question: "What was the name of the treaty that ended WWI?",
                    answers: ["Treaty of Paris", "Treaty of Vienna", "Treaty of Versailles", "Treaty of Rome"],
                    correct: 2
                },
                {
                    question: "Who discovered penicillin?",
                    answers: ["Louis Pasteur", "Alexander Fleming", "Jonas Salk", "Marie Curie"],
                    correct: 1
                },
                {
                    question: "What year did the Soviet Union collapse?",
                    answers: ["1989", "1990", "1991", "1992"],
                    correct: 2
                },
                {
                    question: "Who was known as the 'Iron Lady'?",
                    answers: ["Golda Meir", "Indira Gandhi", "Margaret Thatcher", "Angela Merkel"],
                    correct: 2
                }
            ],
            hard: [
                {
                    question: "In what year was the Magna Carta signed?",
                    answers: ["1215", "1315", "1415", "1515"],
                    correct: 0
                },
                {
                    question: "Who was the last Tsar of Russia?",
                    answers: ["Nicholas I", "Alexander III", "Nicholas II", "Peter III"],
                    correct: 2
                },
                {
                    question: "What was the capital of the Byzantine Empire?",
                    answers: ["Rome", "Athens", "Constantinople", "Alexandria"],
                    correct: 2
                },
                {
                    question: "Who was the founder of the Mongol Empire?",
                    answers: ["Kublai Khan", "Genghis Khan", "Timur", "Attila"],
                    correct: 1
                },
                {
                    question: "What year did the French Revolution begin?",
                    answers: ["1789", "1799", "1779", "1809"],
                    correct: 0
                },
                {
                    question: "Who was the first Emperor of Rome?",
                    answers: ["Julius Caesar", "Augustus", "Nero", "Caligula"],
                    correct: 1
                },
                {
                    question: "What was the name of the first successful English colony in America?",
                    answers: ["Plymouth", "Jamestown", "Roanoke", "Boston"],
                    correct: 1
                },
                {
                    question: "Who led the Reformation in Germany?",
                    answers: ["John Calvin", "Martin Luther", "Henry VIII", "John Knox"],
                    correct: 1
                },
                {
                    question: "What year was the Battle of Waterloo?",
                    answers: ["1812", "1815", "1818", "1821"],
                    correct: 1
                },
                {
                    question: "Who was the pharaoh during the construction of the Great Pyramid?",
                    answers: ["Tutankhamun", "Ramesses II", "Khufu", "Cleopatra"],
                    correct: 2
                }
            ]
        },
        sports: {
            easy: [
                {
                    question: "How many players are on a soccer team?",
                    answers: ["9", "10", "11", "12"],
                    correct: 2
                },
                {
                    question: "What sport is the Super Bowl associated with?",
                    answers: ["Baseball", "Basketball", "American Football", "Soccer"],
                    correct: 2
                },
                {
                    question: "How many rings are on the Olympic flag?",
                    answers: ["4", "5", "6", "7"],
                    correct: 1
                },
                {
                    question: "What is the highest score in a single frame of bowling?",
                    answers: ["10", "20", "30", "40"],
                    correct: 2
                },
                {
                    question: "In tennis, what is zero score called?",
                    answers: ["Nothing", "Love", "Zero", "Nil"],
                    correct: 1
                },
                {
                    question: "How many holes are played in a standard golf round?",
                    answers: ["9", "18", "27", "36"],
                    correct: 1
                },
                {
                    question: "What color belt comes before black in karate?",
                    answers: ["Red", "Brown", "Blue", "Green"],
                    correct: 1
                },
                {
                    question: "How many points is a touchdown worth in American football?",
                    answers: ["3", "6", "7", "8"],
                    correct: 1
                },
                {
                    question: "What is the diameter of a basketball hoop in inches?",
                    answers: ["16", "18", "20", "22"],
                    correct: 1
                },
                {
                    question: "Which sport uses the term 'home run'?",
                    answers: ["Cricket", "Baseball", "Hockey", "Football"],
                    correct: 1
                }
            ],
            medium: [
                {
                    question: "Who has won the most Olympic gold medals?",
                    answers: ["Usain Bolt", "Michael Phelps", "Carl Lewis", "Mark Spitz"],
                    correct: 1
                },
                {
                    question: "What is the maximum break in snooker?",
                    answers: ["147", "180", "200", "250"],
                    correct: 0
                },
                {
                    question: "How many Grand Slam tennis tournaments are there?",
                    answers: ["3", "4", "5", "6"],
                    correct: 1
                },
                {
                    question: "What distance is a marathon?",
                    answers: ["26.2 miles", "20 miles", "30 miles", "25 miles"],
                    correct: 0
                },
                {
                    question: "In which year were the first modern Olympics held?",
                    answers: ["1892", "1896", "1900", "1904"],
                    correct: 1
                },
                {
                    question: "Who is the all-time leading scorer in NBA history?",
                    answers: ["Michael Jordan", "Kobe Bryant", "LeBron James", "Kareem Abdul-Jabbar"],
                    correct: 2
                },
                {
                    question: "How many players are on a rugby union team?",
                    answers: ["13", "15", "17", "19"],
                    correct: 1
                },
                {
                    question: "What is the term for three strikes in a row in bowling?",
                    answers: ["Triple", "Turkey", "Hat-trick", "Strike-out"],
                    correct: 1
                },
                {
                    question: "Which country has won the most FIFA World Cups?",
                    answers: ["Germany", "Argentina", "Brazil", "Italy"],
                    correct: 2
                },
                {
                    question: "What is the length of an Olympic swimming pool?",
                    answers: ["25 meters", "50 meters", "75 meters", "100 meters"],
                    correct: 1
                }
            ],
            hard: [
                {
                    question: "Who holds the record for the most home runs in a single MLB season?",
                    answers: ["Babe Ruth", "Barry Bonds", "Mark McGwire", "Sammy Sosa"],
                    correct: 1
                },
                {
                    question: "What is the Duckworth-Lewis method used for?",
                    answers: ["Tennis scoring", "Cricket rain rules", "Golf handicap", "Swimming timing"],
                    correct: 1
                },
                {
                    question: "How many times has Rafael Nadal won the French Open (as of 2023)?",
                    answers: ["12", "13", "14", "15"],
                    correct: 2
                },
                {
                    question: "What is the weight of a shot put for men?",
                    answers: ["7.26 kg", "8.26 kg", "6.26 kg", "9.26 kg"],
                    correct: 0
                },
                {
                    question: "In which year did Usain Bolt set the 100m world record?",
                    answers: ["2008", "2009", "2012", "2016"],
                    correct: 1
                },
                {
                    question: "What is the name of the trophy awarded to NHL champions?",
                    answers: ["Larry O'Brien Trophy", "Stanley Cup", "Vince Lombardi Trophy", "Commissioner's Trophy"],
                    correct: 1
                },
                {
                    question: "How many games are in a standard volleyball set?",
                    answers: ["Best of 3", "Best of 5", "Best of 7", "Best of 9"],
                    correct: 1
                },
                {
                    question: "What is the maximum time for a chess move in standard FIDE tournaments?",
                    answers: ["60 minutes", "90 minutes", "120 minutes", "No limit"],
                    correct: 1
                },
                {
                    question: "Who won the FIFA World Cup in 1958?",
                    answers: ["Argentina", "Germany", "Brazil", "England"],
                    correct: 2
                },
                {
                    question: "What is a perfect score in gymnastics?",
                    answers: ["9.0", "9.5", "10.0", "10.5"],
                    correct: 2
                }
            ]
        }
    };

    // Game State
    let currentPlayer = "";
    let currentCategory = "general";
    let currentDifficulty = "easy";
    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let correctAnswers = 0;
    let wrongAnswers = 0;
    let timer = null;
    let timeLeft = 30;
    let selectedAnswer = null;

    // Initialize
    function init() {
        loadLeaderboard();
        attachEventListeners();
    }

    // Event Listeners
    function attachEventListeners() {
        $('#start-quiz-btn').click(startQuiz);
        $('#next-btn').click(nextQuestion);
        $('#restart-btn').click(restartQuiz);
        $('#view-leaderboard-btn').click(showLeaderboard);
        $('#back-home-btn').click(backToHome);
        
        // Navigation links
        $('.nav-link').click(function(e) {
            e.preventDefault();
            const target = $(this).attr('href');
            if (target === '#home') {
                backToHome();
            } else if (target === '#leaderboard') {
                showLeaderboard();
            }
        });
    }

    // Start Quiz
    function startQuiz() {
        currentPlayer = $('#player-name').val().trim();
        
        if (currentPlayer === "") {
            alert("Please enter your name!");
            $('#player-name').focus();
            return;
        }

        currentCategory = $('#category-select').val();
        currentDifficulty = $('#difficulty-select').val();
        
        // Get questions for selected category and difficulty
        currentQuestions = shuffleArray([...quizData[currentCategory][currentDifficulty]]);
        currentQuestionIndex = 0;
        score = 0;
        correctAnswers = 0;
        wrongAnswers = 0;

        $('#current-player').text(currentPlayer);
        $('#total-questions').text(currentQuestions.length);
        $('#score').text(score);

        // Hide welcome screen and show quiz screen
        $('#welcome-screen').addClass('d-none');
        $('#quiz-screen').removeClass('d-none');

        loadQuestion();
        startTimer();
    }

    // Load Question
    function loadQuestion() {
        if (currentQuestionIndex >= currentQuestions.length) {
            endQuiz();
            return;
        }

        const question = currentQuestions[currentQuestionIndex];
        selectedAnswer = null;

        $('#current-question').text(currentQuestionIndex + 1);
        $('#question-text').text(question.question);
        
        // Update progress bar
        const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
        $('#progress-bar').css('width', progress + '%');

        // Load answers
        const answersContainer = $('#answers-container');
        answersContainer.empty();

        question.answers.forEach((answer, index) => {
            const answerBtn = $(`
                <button class="answer-btn">
                    <i class="fas fa-circle"></i> ${answer}
                </button>
            `);
            
            answerBtn.click(function() {
                selectAnswer(index);
            });
            
            answersContainer.append(answerBtn);
        });

        $('#next-btn').addClass('d-none');
        timeLeft = 30;
        startTimer();
    }

    // Select Answer
    function selectAnswer(index) {
        if (selectedAnswer !== null) return;

        selectedAnswer = index;
        const question = currentQuestions[currentQuestionIndex];
        const answerBtns = $('.answer-btn');

        // Stop timer
        clearInterval(timer);

        // Disable all buttons
        answerBtns.addClass('disabled');

        // Check if answer is correct
        if (index === question.correct) {
            $(answerBtns[index]).addClass('correct');
            score += calculateScore();
            correctAnswers++;
            $('#score').text(score);
        } else {
            $(answerBtns[index]).addClass('wrong');
            $(answerBtns[question.correct]).addClass('correct');
            wrongAnswers++;
        }

        // Show next button
        setTimeout(() => {
            $('#next-btn').removeClass('d-none');
        }, 1000);
    }

    // Calculate Score
    function calculateScore() {
        // Higher score for faster answers and harder difficulties
        let baseScore = 100;
        
        if (currentDifficulty === 'medium') baseScore = 150;
        if (currentDifficulty === 'hard') baseScore = 200;
        
        // Time bonus
        const timeBonus = Math.floor(timeLeft * 2);
        
        return baseScore + timeBonus;
    }

    // Next Question
    function nextQuestion() {
        currentQuestionIndex++;
        loadQuestion();
    }

    // Timer
    function startTimer() {
        clearInterval(timer);
        timeLeft = 30;
        $('#timer').text(timeLeft);
        $('.timer-card').removeClass('warning');

        timer = setInterval(() => {
            timeLeft--;
            $('#timer').text(timeLeft);

            if (timeLeft <= 10) {
                $('.timer-card').addClass('warning');
            }

            if (timeLeft <= 0) {
                clearInterval(timer);
                // Auto-submit wrong answer
                if (selectedAnswer === null) {
                    selectAnswer(-1); // Invalid index to mark as wrong
                    wrongAnswers++;
                    
                    // Show correct answer
                    const question = currentQuestions[currentQuestionIndex];
                    const answerBtns = $('.answer-btn');
                    answerBtns.addClass('disabled');
                    $(answerBtns[question.correct]).addClass('correct');
                    
                    setTimeout(() => {
                        $('#next-btn').removeClass('d-none');
                    }, 1000);
                }
            }
        }, 1000);
    }

    // End Quiz
    function endQuiz() {
        clearInterval(timer);
        
        // Hide quiz screen and show results
        $('#quiz-screen').addClass('d-none');
        $('#results-screen').removeClass('d-none');

        // Calculate accuracy
        const totalQuestions = currentQuestions.length;
        const accuracy = Math.round((correctAnswers / totalQuestions) * 100);

        // Display results
        $('#final-score').text(score);
        $('#correct-answers').text(correctAnswers);
        $('#wrong-answers').text(wrongAnswers);
        $('#accuracy').text(accuracy + '%');

        // Determine result emoji and title
        let emoji, title;
        if (accuracy >= 90) {
            emoji = '🏆';
            title = 'Outstanding!';
        } else if (accuracy >= 70) {
            emoji = '🎉';
            title = 'Great Job!';
        } else if (accuracy >= 50) {
            emoji = '👍';
            title = 'Good Effort!';
        } else {
            emoji = '💪';
            title = 'Keep Trying!';
        }

        $('#result-emoji').text(emoji);
        $('#result-title').text(title);

        // Save to leaderboard
        saveToLeaderboard();
    }

    // Save to Leaderboard
    function saveToLeaderboard() {
        const totalQuestions = currentQuestions.length;
        const accuracy = Math.round((correctAnswers / totalQuestions) * 100);

        const entry = {
            player: currentPlayer,
            category: currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1),
            difficulty: currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1),
            score: score,
            accuracy: accuracy,
            timestamp: new Date().getTime()
        };

        let leaderboard = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
        leaderboard.push(entry);
        
        // Sort by score (descending)
        leaderboard.sort((a, b) => b.score - a.score);
        
        // Keep only top 50
        leaderboard = leaderboard.slice(0, 50);
        
        localStorage.setItem('quizLeaderboard', JSON.stringify(leaderboard));
    }

    // Load Leaderboard
    function loadLeaderboard() {
        const leaderboard = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
        const tbody = $('#leaderboard-body');
        tbody.empty();

        if (leaderboard.length === 0) {
            tbody.append(`
                <tr>
                    <td colspan="6" class="text-center">No entries yet. Be the first to play!</td>
                </tr>
            `);
            return;
        }

        leaderboard.forEach((entry, index) => {
            const rank = index + 1;
            let rankBadge = `<span class="rank-badge">${rank}</span>`;
            
            if (rank === 1) rankBadge = `<span class="rank-badge rank-1">${rank}</span>`;
            else if (rank === 2) rankBadge = `<span class="rank-badge rank-2">${rank}</span>`;
            else if (rank === 3) rankBadge = `<span class="rank-badge rank-3">${rank}</span>`;

            tbody.append(`
                <tr>
                    <td>${rankBadge}</td>
                    <td><strong>${entry.player}</strong></td>
                    <td><span class="badge bg-primary">${entry.category}</span></td>
                    <td><span class="badge bg-info">${entry.difficulty}</span></td>
                    <td><strong>${entry.score}</strong></td>
                    <td>${entry.accuracy}%</td>
                </tr>
            `);
        });
    }

    // Show Leaderboard
    function showLeaderboard() {
        $('#welcome-screen, #quiz-screen, #results-screen').addClass('d-none');
        $('#leaderboard-screen').removeClass('d-none');
        loadLeaderboard();
    }

    // Restart Quiz
    function restartQuiz() {
        $('#results-screen').addClass('d-none');
        $('#welcome-screen').removeClass('d-none');
        $('#player-name').val('');
    }

    // Back to Home
    function backToHome() {
        clearInterval(timer);
        $('#quiz-screen, #results-screen, #leaderboard-screen').addClass('d-none');
        $('#welcome-screen').removeClass('d-none');
    }

    // Utility: Shuffle Array
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // Initialize the app
    init();
});
