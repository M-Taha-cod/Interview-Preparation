    (function() {
      // ----------  background data : questions & answers  ----------
      const BASE_QUESTIONS = [
        { question: "Work at height ?", answer: "Work at height means any task done in a place where a person could fall and get hurt." },

        { question: "Lifeline kitna weight hold kr skti ha?", answer: "A safety lifeline rope or system has a minimum breaking strength of 5,000 pounds (2,268 kg) per person, and individual worker capacity limits usually range between 310 to 420 lbs (140 to 190 kg) including tools." },

        { question: "Shock absorber kitna open hota?", answer: "Shock absorber ke girne se pehle length 6 feet hoti ha par girne ka bad 3.5 feet aur add ho jata ha." },

        { question: "Free fall and swing fall me difference'?", answer: "free fall is a straight, vertical drop before safety equipment engages, while swing fall is a dangerous pendulum-like side-to-side " },

        { question: "Swing fall k hazards?", answer: "Swing fall se wo kesi building wagera se takra skta ha, us ka girne ka fasla barh skta ha, suspension trauma, aur rasi se latkne ke wja se body ko nuksan puhnch skta ha." },

        { question: "Kitni height pe working at height consider hoti he ?", answer: "Construction site pa 6 Feet aur agr kesi warehouse wagera ma kre to 4 feet." },

        { question: "Work at height pe ppes konsy use hoty hen ?", answer: "Full Body Safety Harness, Safety Helmet, Lanyard with Shock Absorber, lifeline " },

        { question: "Scaffolding kia hoti ?", answer: "Scaffolding means a temporary metal or wooden structure used to support workers and materials during building work, or a helpful teaching framework that is later removed." },

        { question: "Components of Scaffolding?", answer: " Standards (Uprights / Verticals), Ledgers (Horizontals) , Transoms , Guard Rails (Top rail) , Mid Rail ,Toe Board (Kickboard) ,Base Plates ,Sole Boards ,Couplers (Clamps),Diagonal Braces ,Putlog Couplers ,Working Platform (Boards),Ladders / Stairways ,Adjustable Jacks (Screw Jacks) ,Guardrail Clips / Brackets   " },

        { question: "Toe board kitny height ka hota gaurd rail mid rail me kitna fark hota?", answer: "Toe board ke height at least 3.5 inches hoti ha aur mid rail aur guard rail ke darmeyan 19 se 21 inches ka fraq(Gap) hota ha " },

        { question: "Base plate kia hoti?", answer: "Base plate aik metal ka flat piece hota ha jo ka scaffolding ka dhanche ka niche lgai jati ha taka scaffolding ka wazan brabar takseem ho jaye aur scaffolding gire na." },

        { question: "Fire Triangle or what things do we need to start a fire.?", answer: " Oxygen , Fuel , Heat" },

        { question: "What is a rigid lifeline??", answer: "A rigid lifeline is a solid metal rail or track mounted overhead to keep workers safe from falling. Think of it like a heavy-duty curtain rod attached to the ceiling." },

        { question: "What is Hazard?", answer: "A hazard is anything that has the potential to cause harm, injury, illness, or damage to property and the environment." },

        { question: "What is Risk?", answer: "Probability or likelihood that harm will occur as a result of exposure to a hazard." },

        { question: "Fire Extinguishers, their types and colors?", answer: "Color = Red , Type = Water or water mist , Primary Use = Class A (solids like wood, paper, textiles).----- Color = Cream , Type = Foam , Primary Use = Class A & Class B (flammable liquids like petrol and paint).----- Color = Blue , Type = Dry Powder , Primary Use = Class A, B, C (flammable gases), & Electrical fires. ----- Color = Black , Type = Carbon Dioxide (CO₂) , Primary Use = Electrical fires & Class B (flammable liquids) , ----- Color = Yellow , Type = Wet Chemical , Primary Use = Class F (high-temp cooking oils and fats)." },

        { question: "Self discipline in a factory on a construction site.?", answer: "Standardize , Sort , Self Discipline, Sweep , Simplify" },

        { question: "Hierarchy of Control?", answer: "12" },

        { question: "What is the square root of 144?", answer: "Elimination - - Physically remove the hazard , Substitution - - Replace the hazard , Engineering Controls - - Isolate people form the hazard , Administrative Controls - - Change the way people work , PPE - - Personal Protective Equipments" },

        { question: "Risk Assessment process?", answer: "Step 1 -> Identify the hazard , Step 2 -> Decide who might be harm and how , Step 3 -> Evaluate the risk and decide on precautions , Step 4 -> Record you significant findings and implement them , Step 5 -> Review your risk assessment and update it if necessary" },

        { question: "NFPA 704 Symbol or NFPA diamond.?", answer: " Blue - Health HAzard , White - Specific Hazard , Red - Fire Hazard , Yellow - Instability" },

        { question: "How to use a Fire extinguisher??", answer: "We can use the PASS technique. Pull the pin, Aim at the base of the fire, Squeeze the lever, and Sweep from side to side" },

        { question: "What extinguisher is preferred to extinguish the electric fire?", answer: "Carbon Dioxide (CO₂) extinguisher - Class C-rated Dry Chemical or Clean Agent extinguishers" },

        { question: "Classes of fire and risk?", answer: "Class-A = Combustible Materials , Class-B = Flameable Liquids , Class-C = Flameable Gases , Class-D = Combustible Materials , Class-E = Electic Fire , Class F = Cooking Oil/Fat" },

        { question: "How to use a Fire extinguisher?", answer: "We can use the PASS technique. Pull the pin, Aim at the base of the fire, Squeeze the lever, and Sweep from side to side" },
  
        { question: "What extinguisher is preferred to extinguish the electric fire?", answer: "Carbon Dioxide (CO₂) extinguisher - Class C-rated Dry Chemical or Clean Agent extinguishers" },
  
        { question: "What are the 5 main types of Permits to Work?", answer: "Hot Work Permit – for welding, grinding, or any activity that creates sparks or flame. Cold Work Permit – for maintenance tasks that don't involve heat, like repairing pipes or replacing belts, but still have mechanical risks. Confined Space Entry Permit – for entering tanks, silos, or pits where oxygen deficiency or toxic gases are a risk. Excavation Permit – for any digging or trenching work. Electrical Permit / High Voltage Permit – for working on live electrical panels or switchgear." },
  
        { question: "What is ELCB?", answer: "An ELCB stands for Earth Leakage Circuit Breaker" },
  
        { question: "What is MCCB?", answer: "An MCCB stands for Molded Case Circuit Breaker" },
  
        { question: "What is MCB?", answer: "An MCB stands for Miniature Circuit Breaker" },
  
        { question: "What is WMS?", answer: "A WMS stands for Warehouse Management System" },
  
        { question: "What is WPR?", answer: "A WPR stands for Work Permit Receiver" },
  
        { question: "What is MSDS?", answer: "An MSDS stands for Material Safety Data Sheet." },
  
        { question: "What is NFPA?", answer: "An NFPA stands for the National Fire Protection Association" },
  
        { question: "What is grounding?", answer: "Grounding (jise Earthing bhi kaha jata hai) aik aesa safety system hai jo faltu ya leak hone wali bijli (current) ko aik mehfooz raste ke zariye zameen (earth) ke andar bhej deta hai. Iska sab se bara maqsad insano ko fatal electric shock (jaan-lewa jhatke) se bachana aur imarat ko short circuit ki wajah se lagne wali aag se mehfooz rakhna hai." },
  
        { question: "What is Earthing?", answer: "Aik neutral wire jo seedha zameen ke sath juhi ho aur faltu bijli ko zameen mein chore use earthing kehte hain." },
  
        { question: "What is Arcing?", answer: "Electrical Arcing (jise aam tor par Arcing ya 'bijli ka jump marna' kaha jata hai) aik aesa khatarnak amal hai jisme current apne asli raste (wire) ko chor kar hawa ke zariye aik conductor se doosre conductor tak jump karta hai. Jaise ka switch ka sahi tareeke se na lagna ya 2 taron ke bech gap." },
  
        { question: "Inspection of the crane before starting the work.", answer: "Crane ko 2 tareeko se inspect kiya jata hai. Visual/Physical Inspection (Pre-Start) and an Operational Test (Functional Check)" },
  
        { question: "Inspection of electric tools before starting the work.", answer: "Visual aur physical check kiya jata hai. Jaise dekha jata hai kahi se koi wire ya plug to damage nahi hai. Kisi jagah pe koi cut to nahi hai. Machine ko inspect kiya jaye ke wo kisi aisi jagah se damage to nahi hai jahan se current lagne ka khatra ho." },
  
        { question: "What is a Rolling Tower?", answer: "Aik aisa dhaancha jis ke neeche wheels lage hote hain. Ise aam tor par deewaron ya chhaton par rang (painting), plaster, ya bijli ka kaam karne ke liye istemal kiya jata hai taake ise asaani se aik jagah se doosri jagah push (hathora) kar ke le jaya ja sake." },

        { question: "Types of Ladders?", answer: "Step Ladder, Extension Ladder, Single Section Ladder (Straight Ladder), Platform Ladder (Podium Ladder), Trestle Ladder, Multi-Purpose Ladder (Combination Ladder), Attic Ladder (Loft Ladder), Telescoping Ladder, Rolling Ladder (Rolling Tower), Fixed Ladder (Permanent Ladder), Hanging Ladder, Flexible Ladder (Rope Ladder), Folding Ladder, Step Stool, Aluminum Ladder, Fiberglass Ladder, Wooden Ladder" },

        { question: "PPEs used for eclectic work?", answer: "Insulating Rubber Gloves: , Leather Protector Gloves, Dielectric (Insulated) Footwear: ,Arc-Rated (AR) / Flame-Resistant (FR) Clothing: ,Arc Flash Face Shield or Hood: ,Safety Glasses: ,Class E Hard Hat: ,Insulated Hand Tools:" }, 
        
        { question: "Differnce between ELCB and MCCB?", answer: "ELCB (Earth Leakage Circuit Breaker) – A safety device that detects small leakage currents flowing to earth and trips the circuit to prevent electric shock or fire. - MCCB (Molded Case Circuit Breaker) – A type of circuit breaker used for higher current ratings (up to 2500A), with adjustable trip settings for overload and short circuit protection." }
      ];

      // ----------  shuffle function (Fisher-Yates)  ----------
      function shuffleArray(arr) {
        const array = [...arr]; // copy
        for (let i = array.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
      }

      // ----------  state : shuffled questions  ----------
      let quizData = shuffleArray(BASE_QUESTIONS);
      let currentIndex = 0;            // 0‑based
      const totalQuestions = quizData.length;

      // DOM elements
      const questionDisplay = document.getElementById('questionDisplay');
      const answerInput = document.getElementById('answerInput');
      const showAnswerBtn = document.getElementById('showAnswerBtn');
      const nextBtn = document.getElementById('nextQuestionBtn');
      const counterSpan = document.getElementById('questionCounter');
      const feedbackPanel = document.getElementById('feedbackPanel');
      const feedbackIcon = document.getElementById('feedbackIcon');
      const feedbackText = document.getElementById('feedbackText');

      // helper: update UI with current question
      function renderQuestion() {
        const data = quizData[currentIndex];
        questionDisplay.textContent = data.question;
        counterSpan.textContent = `${currentIndex + 1} / ${totalQuestions}`;
        // clear input & reset feedback to neutral
        answerInput.value = '';
        feedbackPanel.className = 'feedback-panel';
        feedbackIcon.textContent = '💬';
        feedbackText.textContent = 'answer will appear here';
        answerInput.focus();
      }

      // show answer: display the correct answer without any correct/wrong judgement
      function handleShowAnswer() {
        const currentQuestion = quizData[currentIndex];
        const correctAnswer = currentQuestion.answer;
        const userAnswer = answerInput.value.trim();

        let displayMessage = '';
        if (userAnswer === '') {
          displayMessage = `📖 correct answer: “${correctAnswer}”`;
        } else {
          displayMessage = `you wrote “${userAnswer}”  ·  answer: “${correctAnswer}”`;
        }

        feedbackPanel.className = 'feedback-panel feedback-showing';
        feedbackIcon.textContent = '📋';
        feedbackText.textContent = displayMessage;
      }

      // move to next question (loop)
      function goToNextQuestion() {
        currentIndex = (currentIndex + 1) % totalQuestions;
        renderQuestion();
      }

      // ----------  event listeners  ----------
      showAnswerBtn.addEventListener('click', handleShowAnswer);
      nextBtn.addEventListener('click', goToNextQuestion);

      // Enter key in input triggers "show answer"
      answerInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleShowAnswer();
        }
      });

      // when user starts typing, show a subtle hint
      answerInput.addEventListener('input', function() {
        if (feedbackPanel.classList.contains('feedback-showing')) {
          feedbackIcon.textContent = '✏️';
          feedbackText.textContent = 'editing your answer… (click "show answer" again)';
        }
      });

      // click on card focuses input (but not on buttons)
      document.querySelector('.card').addEventListener('click', (e) => {
        if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'BUTTON') {
          answerInput.focus();
        }
      });

      // ----------  init  ----------
      renderQuestion();
    })();
